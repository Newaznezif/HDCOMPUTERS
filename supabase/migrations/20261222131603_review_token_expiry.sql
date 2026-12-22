begin;

-- Existing links expire 90 days after their original creation time.
alter table public.review_tokens add column expires_at timestamptz;
update public.review_tokens set expires_at = created_at + interval '90 days';
alter table public.review_tokens alter column expires_at set default (now() + interval '90 days');
alter table public.review_tokens alter column expires_at set not null;

create or replace function public.submit_review(p_token_hash text,p_rating integer,p_body text) returns void
language plpgsql security definer set search_path=public,pg_temp as $$
declare t public.review_tokens;
begin
 if p_token_hash is null or p_token_hash !~ '^[a-f0-9]{64}$'
    or p_rating is null or p_rating not between 1 and 5
    or p_body is null or char_length(trim(p_body)) not between 10 and 3000 then
  raise exception 'Invalid review';
 end if;
 select * into t from public.review_tokens where token_hash=p_token_hash for update;
 if not found or t.used_at is not null or t.expires_at<=clock_timestamp() then
  raise exception 'Invalid token';
 end if;
 insert into public.reviews(token_id,product_id,rating,body) values(t.id,t.product_id,p_rating,trim(p_body));
 update public.review_tokens set used_at=now() where id=t.id;
end $$;

create or replace function public.record_sale(p_product uuid,p_quantity integer,p_price numeric,p_token_hash text,p_sale_date date) returns void
language plpgsql security definer set search_path=public,pg_temp as $$
declare sid uuid;
begin
 if not public.is_admin() then raise exception 'Unauthorized'; end if;
 if p_product is null or p_quantity is null or p_quantity<1 or p_price is null
    or p_price::text in ('NaN','Infinity','-Infinity') or p_price<0 or p_price>999999999999.99
    or p_token_hash is null or p_token_hash !~ '^[a-f0-9]{64}$' or p_sale_date is null then
  raise exception 'Invalid sale';
 end if;
 perform set_config('hd.sale_update','yes',true);
 update public.products set stock=stock-p_quantity where id=p_product and not demo and stock-reserved>=p_quantity;
 if not found then raise exception 'Insufficient stock'; end if;
 perform set_config('hd.sale_update','no',true);
 insert into public.sales(product_id,quantity,unit_price,sale_date) values(p_product,p_quantity,p_price,p_sale_date) returning id into sid;
 insert into public.inventory_movements(product_id,delta,reason) values(p_product,-p_quantity,'Sale '||sid);
 insert into public.review_tokens(sale_id,product_id,token_hash) values(sid,p_product,p_token_hash);
end $$;

commit;
