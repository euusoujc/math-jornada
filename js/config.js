// Configuração do site. Preencha com os dados do seu projeto no Supabase
// (Project Settings → API). A chave "anon"/"publishable" é pública por natureza:
// o acesso aos dados é protegido pelas regras de segurança (RLS) da tabela.
window.APP_CONFIG = {
  SUPABASE_URL: 'https://parmhspefmqzmzgfytrp.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_P5Ylfmojg3MTvi2xkd3hjA_GS44sKPi',
  // Data de início do cronograma (pode ser mudada em Ajustes).
  START_DATE: '2026-12-28',
  // Último dia do módulo de férias de Fenômenos Mecânicos é calculado pela fila; estes são os dias padrão.
  MAT_DAYS: [1, 2, 3, 4, 5, 6], // 0 = domingo
  FIS_DAYS: [1, 3, 5],
};
