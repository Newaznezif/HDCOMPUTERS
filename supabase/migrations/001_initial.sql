begin;
create extension if not exists pgcrypto;
create table public.admins(user_id uuid primary key references auth.users(id) on delete cascade);
create function public.is_admin() returns boolean language sql stable security definer set search_path=public,pg_temp as $$ select exists(select 1 from public.admins where user_id=auth.uid()) $$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon,authenticated;
create table public.products(
 id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null, brand text not null, model text not null, category text not null,
 kind text not null check(kind in ('Laptop','Desktop','Accessory','Other')), condition text not null check(condition in ('New','Used')),
 price numeric(14,2) not null check(price>=0), stock integer not null default 0 check(stock>=0), reserved integer not null default 0 check(reserved>=0 and reserved<=stock),
 published boolean not null default false, featured boolean not null default false, warranty text, description text not null default '',
 specs jsonb not null default '{}' check(jsonb_typeof(specs)='object'), images jsonb not null default '[]' check(jsonb_typeof(images)='array'), created_at timestamptz not null default now()
);
create index products_published_created on public.products(published,created_at desc);
create index products_specs on public.products using gin(specs);
create table public.business_settings(
 id integer primary key check(id=1), name text not null, address text not null, logo text, phone text, whatsapp text, email text, hours text, about text,
 latitude double precision check(latitude between -90 and 90), longitude double precision check(longitude between -180 and 180),
 photos text[] not null default '{}', socials jsonb not null default '{}' check(jsonb_typeof(socials)='object'),
 check((latitude is null)=(longitude is null))
);
insert into public.business_settings(id,name,address) values(1,'HD Computers','XQXP+M8J, Helzer Tower, Bole, Addis Ababa, Ethiopia');
create table public.sales(
 id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id),
 quantity integer not null check(quantity>0), unit_price numeric(14,2) not null check(unit_price>=0),
 sale_date date not null default current_date,
 total numeric(18,2) generated always as (quantity*unit_price) stored, created_at timestamptz not null default now()
);
create table public.inventory_movements(
 id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id),
 delta integer not null, reason text not null, created_at timestamptz not null default now()
);
create table public.review_tokens(
 id uuid primary key default gen_random_uuid(), sale_id uuid unique not null references public.sales(id),
 product_id uuid not null references public.products(id), token_hash text unique not null, used_at timestamptz, created_at timestamptz not null default now()
);
create table public.reviews(
 id uuid primary key default gen_random_uuid(), token_id uuid unique not null references public.review_tokens(id),
 product_id uuid not null references public.products(id), rating integer not null check(rating between 1 and 5),
 body text not null check(char_length(body) between 10 and 3000),
 status text not null default 'pending' check(status in ('pending','approved','rejected','hidden')), created_at timestamptz not null default now()
);
create index reviews_product_status on public.reviews(product_id,status);
alter table public.admins enable row level security;
alter table public.products enable row level security;
alter table public.business_settings enable row level security;
alter table public.sales enable row level security;
alter table public.inventory_movements enable row level security;
alter table public.review_tokens enable row level security;
alter table public.reviews enable row level security;
revoke all on public.admins,public.products,public.business_settings,public.sales,public.inventory_movements,public.review_tokens,public.reviews from anon,authenticated;
grant select on public.admins to authenticated;
create policy admin_self on public.admins for select to authenticated using(user_id=auth.uid());
grant select on public.products,public.business_settings to anon,authenticated;
grant select(id,product_id,rating,body,status,created_at) on public.reviews to anon,authenticated;
grant insert,update,delete on public.products to authenticated;
grant update on public.business_settings to authenticated;
grant select on public.sales,public.inventory_movements,public.review_tokens to authenticated;
grant select,update on public.reviews to authenticated;
create policy published_products on public.products for select using(published);
create policy manage_products on public.products for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy public_settings on public.business_settings for select using(true);
create policy manage_settings on public.business_settings for update to authenticated using(public.is_admin()) with check(public.is_admin());
create policy public_reviews on public.reviews for select using(status='approved');
create policy manage_reviews on public.reviews for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy private_sales on public.sales for select to authenticated using(public.is_admin());
create policy private_movements on public.inventory_movements for select to authenticated using(public.is_admin());
create policy private_tokens on public.review_tokens for select to authenticated using(public.is_admin());
create function public.log_stock_change() returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if TG_OP='INSERT' then
  insert into public.inventory_movements(product_id,delta,reason) values(new.id,new.stock,'Initial stock');
 elsif new.stock<>old.stock and coalesce(current_setting('hd.sale_update',true),'')<>'yes' then
  insert into public.inventory_movements(product_id,delta,reason) values(new.id,new.stock-old.stock,'Stock adjustment');
 end if;
 return new;
end $$;
create trigger stock_audit after insert or update of stock on public.products for each row execute function public.log_stock_change();
revoke all on function public.log_stock_change() from public;
create function public.record_sale(p_product uuid,p_quantity integer,p_price numeric,p_token_hash text,p_sale_date date) returns void
language plpgsql security definer set search_path=public,pg_temp as $$
declare sid uuid;
begin
 if not public.is_admin() then raise exception 'Unauthorized'; end if;
 if p_quantity<1 or p_price<0 or p_token_hash !~ '^[a-f0-9]{64}$' then raise exception 'Invalid sale'; end if;
 perform set_config('hd.sale_update','yes',true);
 update public.products set stock=stock-p_quantity where id=p_product and stock-reserved>=p_quantity;
 if not found then raise exception 'Insufficient stock'; end if;
 perform set_config('hd.sale_update','no',true);
 insert into public.sales(product_id,quantity,unit_price,sale_date) values(p_product,p_quantity,p_price,p_sale_date) returning id into sid;
 insert into public.inventory_movements(product_id,delta,reason) values(p_product,-p_quantity,'Sale '||sid);
 insert into public.review_tokens(sale_id,product_id,token_hash) values(sid,p_product,p_token_hash);
end $$;
revoke all on function public.record_sale(uuid,integer,numeric,text,date) from public;
grant execute on function public.record_sale(uuid,integer,numeric,text,date) to authenticated;
create function public.submit_review(p_token_hash text,p_rating integer,p_body text) returns void
language plpgsql security definer set search_path=public,pg_temp as $$
declare t public.review_tokens;
begin
 if p_rating not between 1 and 5 or char_length(trim(p_body)) not between 10 and 3000 then raise exception 'Invalid review'; end if;
 select * into t from public.review_tokens where token_hash=p_token_hash and used_at is null for update;
 if not found then raise exception 'Invalid token'; end if;
 insert into public.reviews(token_id,product_id,rating,body) values(t.id,t.product_id,p_rating,trim(p_body));
 update public.review_tokens set used_at=now() where id=t.id;
end $$;
revoke all on function public.submit_review(text,integer,text) from public;
grant execute on function public.submit_review(text,integer,text) to anon,authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values('shop-images','shop-images',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
create policy shop_image_read on storage.objects for select using(bucket_id='shop-images');
create policy shop_image_insert on storage.objects for insert to authenticated with check(bucket_id='shop-images' and public.is_admin());
create policy shop_image_delete on storage.objects for delete to authenticated using(bucket_id='shop-images' and public.is_admin());
commit;
