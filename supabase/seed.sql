insert into public.games (title, slug)
values
  ('Monster Hunter Wilds', 'monster-hunter-wilds'),
  ('Street Fighter 6', 'street-fighter-6'),
  ('Resident Evil Requiem', 'resident-evil-requiem')
on conflict (slug) do nothing;