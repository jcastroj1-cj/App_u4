-- Pega esto en Supabase > SQL Editor > Run
create table usuario (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  email text not null unique,
  rol text not null default 'MEMBER' check (rol in ('ADMIN','MEMBER','REVIEWER')),
  creado_en timestamptz default now()
);

create table computadores (
  id bigint generated always as identity primary key,
  marca text not null,
  categoria text not null,
  marca_cpu text not null,
  velocidad_cpu numeric(4,2) not null,
  tecnologia_ram text not null,
  capacidad_ram int not null,
  tecnologia_disco text not null,
  capacidad_disco int not null,
  num_puertos_usb int default 0,
  num_puertos_hdmi int default 0,
  marca_monitor text,
  pulgadas numeric(4,1),
  precio numeric(12,2) not null check (precio >= 0)
);

alter table usuario enable row level security;
alter table computadores enable row level security;
create policy "usuario autenticados" on usuario for all to authenticated using (true) with check (true);
create policy "computadores autenticados" on computadores for all to authenticated using (true) with check (true);

-- Al registrarse en Auth se crea su fila en la tabla usuario
create function public.nuevo_usuario() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into usuario (id, nombre, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'nombre', split_part(new.email,'@',1)), new.email)
  on conflict do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.nuevo_usuario();
