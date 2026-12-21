# Base & Cálculo

Plataforma de estudo de matemática (do básico ao cálculo para ciência de dados) e de Fenômenos Mecânicos (UFABC), com cronograma de 1 hora por dia, calendário, progresso, revisão espaçada e exercícios com correção automática.

- Site estático (HTML, CSS e JavaScript puros), instalável como aplicativo (PWA) e funcionando sem internet.
- Progresso sincronizado entre aparelhos pelo Supabase (login por link no e-mail). Sem login, fica salvo no próprio aparelho.
- Conteúdo em `js/curriculum.js`; geradores de exercícios em `js/exercises.js`.

## Configuração do Supabase
1. Rode `supabase/schema.sql` no SQL Editor do projeto.
2. Em Authentication → URL Configuration, coloque o endereço do site em **Site URL** e em **Redirect URLs**.
3. URL do projeto e chave publicável ficam em `js/config.js` (a chave é pública; a proteção vem das regras RLS).

## Rodar localmente
```
python3 -m http.server 8000
```
e abra http://localhost:8000.

Vídeos: Professor Ferretto, Uai Física, Universo Narrado, UNIVESP e 3Blue1Brown, todos no YouTube.
