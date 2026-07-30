create table if not exists public.cms_documents (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists cms_documents_set_updated_at on public.cms_documents;
create trigger cms_documents_set_updated_at
before update on public.cms_documents
for each row
execute function public.set_updated_at();

alter table public.cms_documents enable row level security;

insert into storage.buckets (id, name, public)
values ('cms-uploads', 'cms-uploads', true)
on conflict (id) do update
set public = true;
