-- Reportes de avance por pregunta y del embudo completo (desde el 2026-12-10).
-- Pegar en Supabase: SQL Editor -> New query -> Run. Cada consulta se puede
-- correr sola (seleccionarla y Run). Cambiar '30 days' por el período que se
-- quiera mirar.

-- 1. Dónde se va la gente, pregunta por pregunta (formato "una").
--    respondieron: cuántos respondieron esa pregunta.
--    pct_siguen: respondieron esa pregunta / respondieron la primera.
--    se_fueron_aqui: respondieron la anterior pero no esta.
--    segundos: promedio de tiempo en responderla (solo formato "una").
with totals as (
  select test_slug, question,
    sum(answered_count) as respondieron,
    sum(time_sum_ms) as ms,
    sum(timed_count) as medidas
  from question_progress
  where format = 'una'
    and week >= (now() at time zone 'America/Santiago')::date - interval '30 days'
  group by test_slug, question
)
select
  t.test_slug as test,
  t.question as pregunta,
  t.respondieron,
  round(100.0 * t.respondieron / nullif(first_value(t.respondieron) over w, 0), 1) as pct_siguen,
  lag(t.respondieron) over w - t.respondieron as se_fueron_aqui,
  round(t.ms / nullif(t.medidas, 0) / 1000.0, 1) as segundos,
  left(q.text, 80) as texto
from totals t
left join lateral (
  select text from questions
  where questions.test_slug = t.test_slug and questions.number = t.question
  order by test_version desc limit 1
) q on true
window w as (partition by t.test_slug order by t.question)
order by t.test_slug, t.question;

-- 2. Las 15 preguntas donde más gente se va (todas las pruebas juntas).
with totals as (
  select test_slug, question, sum(answered_count) as respondieron
  from question_progress
  where format = 'una'
    and week >= (now() at time zone 'America/Santiago')::date - interval '30 days'
  group by test_slug, question
), drops as (
  select test_slug, question, respondieron,
    lag(respondieron) over (partition by test_slug order by question) - respondieron as se_fueron_aqui
  from totals
)
select test_slug as test, question as pregunta, respondieron, se_fueron_aqui
from drops
where se_fueron_aqui > 0
order by se_fueron_aqui desc
limit 15;

-- 3. Las 15 preguntas más lentas (posibles preguntas confusas o largas).
select
  test_slug as test,
  question as pregunta,
  sum(timed_count) as medidas,
  round(sum(time_sum_ms) / nullif(sum(timed_count), 0) / 1000.0, 1) as segundos
from question_progress
where format = 'una'
  and week >= (now() at time zone 'America/Santiago')::date - interval '30 days'
group by test_slug, question
having sum(timed_count) >= 20
order by segundos desc
limit 15;

-- 4. Embudo completo por test: portada vista -> empezó -> terminó ->
--    vio el resultado -> compartió.
select
  test_slug as test,
  count(*) filter (where event = 'cover_viewed') as portadas,
  count(distinct session_id) filter (where event = 'test_started') as empezaron,
  round(
    100.0 * count(distinct session_id) filter (where event = 'test_started')
      / nullif(count(*) filter (where event = 'cover_viewed'), 0),
    1
  ) as pct_empiezan,
  count(distinct session_id) filter (where event = 'test_completed') as terminaron,
  count(distinct session_id) filter (where event = 'result_viewed') as vieron_resultado,
  count(distinct session_id) filter (where event = 'share_click') as compartieron,
  round(
    100.0 * count(distinct session_id) filter (where event = 'share_click')
      / nullif(count(distinct session_id) filter (where event = 'result_viewed'), 0),
    1
  ) as pct_comparten
from events
where created_at > now() - interval '30 days'
  and created_at >= '2026-12-10'
group by test_slug
order by portadas desc;
