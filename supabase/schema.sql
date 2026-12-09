-- ════════════════════════════════════════════════════════════════════
-- CuadraIA — esquema de base de datos
-- Pégalo completo en Supabase → SQL Editor → New query → Run.
-- Se puede ejecutar varias veces: no borra ni duplica nada.
-- ════════════════════════════════════════════════════════════════════

-- ── movimientos: ventas, gastos y fiados de la caja ──────────────────
create table if not exists public.movimientos (
  id              uuid primary key default gen_random_uuid(),
  tipo            text not null check (tipo in ('venta', 'gasto', 'fiado')),
  concepto        text not null,
  cantidad        numeric not null default 1 check (cantidad > 0),
  precio_unitario numeric not null default 0 check (precio_unitario >= 0),
  total           numeric not null check (total >= 0),
  cliente         text,
  pagado          boolean not null default true,
  origen          text not null default 'manual' check (origen in ('voz', 'manual')),
  creado_en       timestamptz not null default now()
);
create index if not exists movimientos_creado_en_idx on public.movimientos (creado_en desc);

-- ── productos: inventario ────────────────────────────────────────────
create table if not exists public.productos (
  id             uuid primary key default gen_random_uuid(),
  nombre         text not null,
  precio_venta   numeric not null default 0 check (precio_venta >= 0),
  costo          numeric not null default 0 check (costo >= 0),
  stock          integer not null default 0 check (stock >= 0),
  stock_minimo   integer not null default 0 check (stock_minimo >= 0),
  actualizado_en timestamptz not null default now()
);

-- ── fiados: libreta de cuentas por cobrar ────────────────────────────
create table if not exists public.fiados (
  id              uuid primary key default gen_random_uuid(),
  cliente         text not null,
  concepto        text not null,
  monto_pendiente numeric not null check (monto_pendiente >= 0),
  estado          text not null default 'pendiente' check (estado in ('pendiente', 'pagado')),
  creado_en       timestamptz not null default now()
);
create index if not exists fiados_estado_idx on public.fiados (estado);

-- ── Permisos (RLS) ───────────────────────────────────────────────────
-- MODO DEMO: cualquiera con la anon key puede leer y escribir.
-- Sirve para el concurso; antes de publicar la app hay que agregar login
-- y cambiar estas políticas para que cada negocio vea solo sus datos.
alter table public.movimientos enable row level security;
alter table public.productos   enable row level security;
alter table public.fiados      enable row level security;

drop policy if exists "demo acceso total" on public.movimientos;
drop policy if exists "demo acceso total" on public.productos;
drop policy if exists "demo acceso total" on public.fiados;
create policy "demo acceso total" on public.movimientos for all to anon, authenticated using (true) with check (true);
create policy "demo acceso total" on public.productos   for all to anon, authenticated using (true) with check (true);
create policy "demo acceso total" on public.fiados      for all to anon, authenticated using (true) with check (true);

-- ── Productos de ejemplo (solo si la tabla está vacía) ───────────────
-- Coinciden con los ejemplos rápidos del modo mostrador.
insert into public.productos (nombre, precio_venta, costo, stock, stock_minimo)
select * from (values
  ('Empanada',     1.25, 0.60, 30,  5),
  ('Jugo natural', 1.00, 0.40, 20,  5),
  ('Cola',         0.75, 0.45, 24,  6),
  ('Pan',          0.15, 0.08, 50, 10),
  ('Leche',        1.10, 0.90, 12,  3),
  ('Salchipapa',   2.50, 1.20, 15,  3)
) as v(nombre, precio_venta, costo, stock, stock_minimo)
where not exists (select 1 from public.productos);

-- Que la API vea las tablas nuevas de inmediato (evita el error PGRST205).
notify pgrst, 'reload schema';
