-- =====================================================================
--  Latido v2 · Supabase (plan gratis) pausa los proyectos con POCA actividad
--  en 7 días, no solo con cero. Un latido cada 3 días no alcanzó.
--  Ahora GitHub Actions llama a public.latido() 2 veces al día, y cada
--  llamada además de escribir un latido LEE todas las tablas del sistema
--  (cuenta sus filas), como haría un usuario real.
--  · La tabla "latidos" sigue oculta (RLS sin políticas).
--  · Máximo un latido escrito cada 10 minutos (evita que alguien la llene).
--  · Borra los latidos de más de 90 días.
-- =====================================================================
create table if not exists public.latidos (
  id      bigint generated always as identity primary key,
  at      timestamptz not null default now(),
  origen  text not null default 'github-actions'
);
alter table public.latidos enable row level security;   -- sin políticas: nadie la ve por la API

drop function if exists public.latido();

create function public.latido()
returns json
language plpgsql security definer set search_path = public as $$
declare
  v_at     timestamptz;
  v_tablas int := 0;
  v_filas  bigint := 0;
  v_n      bigint;
  t        record;
begin
  -- 1) Escribir el latido (máximo uno cada 10 minutos)
  select at into v_at from public.latidos where at > now() - interval '10 minutes' order by at desc limit 1;
  if v_at is null then
    insert into public.latidos default values returning at into v_at;
    delete from public.latidos where at < now() - interval '90 days';
  end if;

  -- 2) Leer todas las tablas del sistema (solo cuenta filas, no devuelve datos)
  for t in
    select tablename from pg_tables
    where schemaname = 'public' and tablename <> 'latidos'
  loop
    execute format('select count(*) from public.%I', t.tablename) into v_n;
    v_tablas := v_tablas + 1;
    v_filas  := v_filas + v_n;
  end loop;

  -- (no devuelve cuántas filas hay: la función es pública y no hace falta mostrarlo)
  return json_build_object('latido', v_at, 'tablas_leidas', v_tablas);
end $$;

revoke all on function public.latido() from public;
grant execute on function public.latido() to anon, authenticated;
