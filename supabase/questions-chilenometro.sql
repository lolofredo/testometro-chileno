-- Generado por scripts/generate-questions-sql.mjs. No editar a mano.
-- Se pega en Supabase: SQL Editor -> New query -> Run, SIN seleccionar texto.
-- Reemplaza las preguntas de cada test y versión; se puede correr de nuevo.

create table if not exists questions (
  test_slug text not null,
  test_version text not null,
  number smallint not null,
  text text not null,
  primary key (test_slug, test_version, number)
);

-- Solo se lee desde el panel de Supabase: sin acceso con la clave pública.
alter table questions enable row level security;
revoke all on table questions from anon, authenticated;

delete from questions where test_slug = 'chilenometro' and test_version = '1.0';
insert into questions (test_slug, test_version, number, text) values
  ('chilenometro', '1.0', 1, '¿Te gusta el pan con manjar?'),
  ('chilenometro', '1.0', 2, '¿Les dices "tío" y "tía" a los amigos de tus papás?'),
  ('chilenometro', '1.0', 3, '¿Has quedado con palta y mayo hasta los codos por comerte un completo?'),
  ('chilenometro', '1.0', 4, '¿Has dicho "el chileno es así" como si tú no fueras chileno?'),
  ('chilenometro', '1.0', 5, '¿Has llegado una hora tarde a un cumpleaños y aun así fuiste de los primeros?'),
  ('chilenometro', '1.0', 6, '¿Has dicho "es chileno" con orgullo cada vez que aparece Pedro Pascal en una serie?'),
  ('chilenometro', '1.0', 7, '¿Cantaste en el colegio "Yola tumba será de los libres" sin saber quién era la Yola?'),
  ('chilenometro', '1.0', 8, '¿Has abierto una casata de helado del congelador y has encontrado porotos o pino?'),
  ('chilenometro', '1.0', 9, '¿Has ido a La Piojera?'),
  ('chilenometro', '1.0', 10, '¿Has obligado a un extranjero a probar la piscola o el terremoto?'),
  ('chilenometro', '1.0', 11, 'Cuando tiembla, ¿te paras solo si se empiezan a caer las cosas?'),
  ('chilenometro', '1.0', 12, '¿Te fijas más en las pifias que en los chistes cuando ves a un humorista en el Festival de Viña?'),
  ('chilenometro', '1.0', 13, '¿Has tenido que cambiar palabras para que te entienda alguien de otro país?'),
  ('chilenometro', '1.0', 14, '¿Le tienes más cariño a Bielsa que a la mayoría de los técnicos chilenos?'),
  ('chilenometro', '1.0', 15, '¿Te quejas de Chile todo el año, pero para el 18 andas con la bandera pintada en la cara?'),
  ('chilenometro', '1.0', 16, '¿Has dicho en serio que somos "los ingleses de Sudamérica"?'),
  ('chilenometro', '1.0', 17, '¿Has amenazado con ir al SERNAC sabiendo que sirve menos que un cenicero en una moto?'),
  ('chilenometro', '1.0', 18, 'En buen chileno, ¿te has hecho el hueón?'),
  ('chilenometro', '1.0', 19, '¿Quieres más a 31 Minutos que a algunos de tus familiares?'),
  ('chilenometro', '1.0', 20, '¿Te sigue dando rabia que Julio Iglesias prometiera en Viña ponerle Chile a un hijo y al final le pusiera Enrique?'),
  ('chilenometro', '1.0', 21, '¿Has comido curanto?'),
  ('chilenometro', '1.0', 22, '¿Has visto el video prohibido del Profesor Rossa más veces que tus propios videos de infancia?'),
  ('chilenometro', '1.0', 23, '¿Has comprado algo que no necesitabas en doce cuotas "precio contado"?'),
  ('chilenometro', '1.0', 24, '¿Has dicho "ahora sí vamos al Mundial" en cada clasificatoria?'),
  ('chilenometro', '1.0', 25, '¿Crees que si Alexis Sánchez se postula a presidente, gana?'),
  ('chilenometro', '1.0', 26, '¿Sientes que un Año Nuevo sin "Un año más" no es Año Nuevo?'),
  ('chilenometro', '1.0', 27, '¿Has visto más a Gabriela Mistral en el billete de cinco lucas que en un libro?'),
  ('chilenometro', '1.0', 28, '¿Lloraste cuando Chile quedó fuera por penales contra Brasil en el Mundial 2014?'),
  ('chilenometro', '1.0', 29, '¿Prefieres que gane la Selección antes que tu equipo? Aquí se ven los reales.'),
  ('chilenometro', '1.0', 30, '¿Has votado en algún concurso internacional para que gane un chileno?');

notify pgrst, 'reload schema';
