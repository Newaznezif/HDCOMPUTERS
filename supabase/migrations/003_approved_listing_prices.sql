begin;

-- Match both the original starter ID and slug so unrelated inventory is untouched.
update public.products as p
set price = v.price, price_confirmed = true
from (values
  ('00000000-0000-4000-8000-000000000001'::uuid, 'thinkpad-t14', 78000),
  ('00000000-0000-4000-8000-000000000002'::uuid, 'latitude-7490', 47000),
  ('00000000-0000-4000-8000-000000000003'::uuid, 'elitebook-840', 75000),
  ('00000000-0000-4000-8000-000000000004'::uuid, 'macbook-air', 35000),
  ('00000000-0000-4000-8000-000000000005'::uuid, 'vivobook-15', 55000),
  ('00000000-0000-4000-8000-000000000006'::uuid, 'lenovo-legion-y7000p', 105000),
  ('00000000-0000-4000-8000-000000000007'::uuid, 'optiplex-990', 22000),
  ('00000000-0000-4000-8000-000000000008'::uuid, 'prodesk-600', 27000),
  ('00000000-0000-4000-8000-000000000009'::uuid, 'precision-3620', 48000),
  ('00000000-0000-4000-8000-000000000010'::uuid, 'ideapad-320', 40000)
) as v(id, slug, price)
where p.id = v.id and p.slug = v.slug;

commit;
