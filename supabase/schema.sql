-- Exécuter dans l'éditeur SQL de Supabase

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  balance_xof integer not null default 0 check (balance_xof >= 0),
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  service text not null,
  country text not null,
  phone text not null,
  provider_id text not null,
  price_xof integer not null,
  status text not null default 'waiting' check (status in ('waiting','received','canceled','expired')),
  sms_code text,
  sms_text text,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index on public.orders (user_id, created_at desc);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount_xof integer not null check (amount_xof > 0),
  provider_ref text,
  status text not null default 'pending' check (status in ('pending','approved','failed')),
  created_at timestamptz not null default now()
);
create index on public.transactions (provider_ref);

-- Profil personnalisable (tableau de bord client)
alter table public.profiles add column full_name text;
alter table public.profiles add column phone text;

-- Messages du formulaire de contact (lus plus tard depuis le panel admin)
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security; -- aucune policy : accès via clé service uniquement

-- Création automatique du profil à l'inscription
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Débit atomique : renvoie false si solde insuffisant
create function public.debit_balance(p_user uuid, p_amount integer) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  update profiles set balance_xof = balance_xof - p_amount
   where id = p_user and balance_xof >= p_amount;
  return found;
end $$;

create function public.credit_balance(p_user uuid, p_amount integer) returns void
language plpgsql security definer set search_path = public as $$
begin
  update profiles set balance_xof = balance_xof + p_amount where id = p_user;
end $$;

-- Sécurité : les utilisateurs ne lisent que leurs propres données, jamais d'écriture directe
alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.transactions enable row level security;

create policy "own profile" on public.profiles for select using (auth.uid() = id);
create policy "own orders" on public.orders for select using (auth.uid() = user_id);
create policy "own transactions" on public.transactions for select using (auth.uid() = user_id);

revoke execute on function public.debit_balance, public.credit_balance from anon, authenticated;
