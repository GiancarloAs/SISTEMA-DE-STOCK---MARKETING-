-- =====================================================================
--  11_latidos.sql · Tabla "fantasma" para que Supabase (plan gratis) no pause el proyecto
--  Una tarea de GitHub Actions llama a public.latido() cada 3 días.
--  · No aparece en el sistema. Nadie puede leerla ni editarla desde la web (RLS sin políticas).
--  · La función solo inserta una fila y borra las de más de 90 días.
-- =====================================================================
create table if not exists public.latidos (
  id      bigint generated always as identity primary key,
  at      timestamptz not null default now(),
  origen  text not null default 'github-actions'
);
alter table public.latidos enable row level security;   -- sin políticas: nadie la ve por la API

create or replace function public.latido()
returns timestamptz
language plpgsql security definer set search_path = public as $$
declare v_at timestamptz;
begin
  -- como máximo un latido por hora (evita que alguien llene la tabla)
  select at into v_at from public.latidos where at > now() - interval '1 hour' order by at desc limit 1;
  if v_at is not null then return v_at; end if;
  insert into public.latidos default values returning at into v_at;
  delete from public.latidos where at < now() - interval '90 days';
  return v_at;
end $$;
revoke all on function public.latido() from public;
grant execute on function public.latido() to anon, authenticated;
