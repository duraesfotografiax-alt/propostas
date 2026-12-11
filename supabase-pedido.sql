-- Pedidos que chegam pelo link de orçamento (orcamento.html).
-- O visitante só consegue CRIAR um pedido novo (não lê nem altera nada).
-- Rode uma vez no Supabase: SQL Editor > New query > colar > Run.
create or replace function public.criar_pedido(p_slug text, p_dados jsonb)
returns text
language plpgsql security definer set search_path = public
as $$
begin
  if p_slug is null or p_slug !~ '^[a-z0-9-]{3,60}$' then raise exception 'slug invalido'; end if;
  if p_dados is null or jsonb_typeof(p_dados) <> 'object' or length(p_dados::text) > 20000
     or coalesce(p_dados->>'origem','') <> 'site' then
    raise exception 'pedido invalido';
  end if;
  insert into public.propostas (slug, dados) values (p_slug, p_dados);
  return p_slug;
end;
$$;

revoke all on function public.criar_pedido(text, jsonb) from public;
grant execute on function public.criar_pedido(text, jsonb) to anon, authenticated;
