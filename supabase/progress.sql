-- Avance anónimo por pregunta, solo como contadores (Testómetro Chileno).
-- Se pega en Supabase: SQL Editor -> New query -> Run, SIN seleccionar texto.
-- Se puede correr más de una vez sin problema.
--
-- Para saber en qué pregunta se va la gente y cuánto se demora en cada una.
-- No se guarda ninguna fila por persona: por test, versión, formato, semana
-- (lunes, hora de Chile) y pregunta solo hay tres números. El sitio llama a
-- record_question() la primera vez que alguien responde una pregunta.
--   answered_count: cuántos respondieron esa pregunta (la diferencia con la
--                   anterior es cuántos se fueron ahí).
--   time_sum_ms / timed_count: tiempo total y número de mediciones válidas
--                   (entre 0,3 y 60 segundos), para sacar el promedio.
-- Necesita la tabla questions (questions.sql) para validar cada envío.
-- También agrega los eventos cover_viewed y result_viewed a la tabla events.

create table if not exists question_progress (
  test_slug text not null check (test_slug ~ '^[a-z0-9-]{1,40}$'),
  test_version text not null check (test_version ~ '^[0-9a-z.-]{1,10}$'),
  format text not null check (format in ('una', 'bloques')),
  week date not null,
  question smallint not null check (question between 1 and 200),
  answered_count integer not null default 0 check (answered_count >= 0),
  time_sum_ms bigint not null default 0 check (time_sum_ms >= 0),
  timed_count integer not null default 0 check (timed_count >= 0),
  primary key (test_slug, test_version, format, week, question)
);

-- Nadie puede leer ni escribir la tabla con la clave pública: solo se suma a
-- través de record_question(). Los reportes se ven desde el panel.
alter table question_progress enable row level security;
revoke all on table question_progress from anon, authenticated;

-- p_question: posición de la pregunta en el test (desde 1).
-- p_ms: milisegundos entre que apareció la pregunta y la respuesta, o null
-- (en bloques no se mide). Fuera de 300 a 60000 se cuenta la respuesta pero
-- no el tiempo (alguien que dejó el celular botado no ensucia el promedio).
create or replace function record_question(
  p_test_slug text,
  p_test_version text,
  p_format text,
  p_question integer,
  p_ms integer
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_week date := (date_trunc('week', now() at time zone 'America/Santiago'))::date;
  v_questions integer;
  v_timed boolean := p_ms is not null and p_ms between 300 and 60000;
begin
  if p_test_slug is null or p_test_slug !~ '^[a-z0-9-]{1,40}$'
    or p_test_version is null or p_test_version !~ '^[0-9a-z.-]{1,10}$'
    or p_format is null or p_format not in ('una', 'bloques')
    or p_question is null or p_question < 1 then
    raise exception 'invalid progress';
  end if;

  select count(*) into v_questions
  from questions
  where test_slug = p_test_slug and test_version = p_test_version;

  if v_questions = 0 or p_question > v_questions then
    raise exception 'invalid progress';
  end if;

  insert into question_progress (test_slug, test_version, format, week, question, answered_count, time_sum_ms, timed_count)
  values (
    p_test_slug,
    p_test_version,
    p_format,
    v_week,
    p_question,
    1,
    case when v_timed then p_ms else 0 end,
    case when v_timed then 1 else 0 end
  )
  on conflict (test_slug, test_version, format, week, question) do update set
    answered_count = question_progress.answered_count + 1,
    time_sum_ms = question_progress.time_sum_ms + excluded.time_sum_ms,
    timed_count = question_progress.timed_count + excluded.timed_count;
end;
$$;

revoke all on function record_question(text, text, text, integer, integer) from public, anon, authenticated;
grant execute on function record_question(text, text, text, integer, integer) to anon;

-- Eventos nuevos en events:
--   cover_viewed: alguien vio la portada de un test (/tests/<slug>), para
--                 comparar con cuántos tocan "Empezar".
--   result_viewed: alguien vio su resultado (una vez por test terminado),
--                  para el embudo resultado -> compartir.
alter table events drop constraint if exists events_event_check;
alter table events add constraint events_event_check check (
  event in (
    'test_started',
    'test_completed',
    'block_completed',
    'share_click',
    'shared_link_opened',
    'shared_link_cta_click',
    'next_test_click',
    'cover_viewed',
    'result_viewed'
  )
);

notify pgrst, 'reload schema';
