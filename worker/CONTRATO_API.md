# Contrato de integracao do Worker (proxima configuracao)

O Worker ainda nao esta implementado. Nunca coloque Client Secret, token ou chave no HTML.

## GET /login?return=<url>
Inicia OAuth GitHub com state e PKCE quando aplicavel. A URL de retorno deve estar em lista permitida.

## GET /session
Retorna `{ "authorized": true, "login": "usuario" }` somente apos validar sessao assinada e permissao `push`/write no repositorio `MrAnderson2714/Report`. Em qualquer outro caso retorna 401 ou `{ "authorized": false }`.

## POST /logout
Revoga sessao do Worker e cookie.

## POST /publish
Exige sessao autenticada, checagem de colaborador em cada publicacao, CSRF e Origin permitido.
Body `{ "rows": [...], "summary": {...}, "files": [...] }`.
Revalidar schema, limite de tamanho, formato, volume e consistencia do payload NO SERVIDOR. Nao confiar em contagens do navegador. Registrar auditoria de usuario, data, contagem e nomes dos arquivos no commit.
Buscar SHA atual do `data/base.json` via GitHub Contents API e atualizar usando PUT com SHA e commit. Tratar 409 como conflito e solicitar nova tentativa com revalidacao. Nao expor token do Worker.
Resposta `{ "commit": "sha" }` somente apos confirmacao da API do GitHub.

## CORS e cookies
Permitir apenas a origem configurada de GitHub Pages, `Access-Control-Allow-Credentials: true`, cookie `HttpOnly; Secure; SameSite=None` quando cross-site, CSRF por token e validacao de Origin. Preferir hospedar Worker sob dominio compativel para evitar bloqueios de cookies de terceiros.

## Dados
`data/base.json` fica PUBLICO em GitHub Pages e no repositorio publico. Revisar LGPD, logins, contratos e outros identificadores antes de publicar. Caso sensivel, usar repositorio privado e API autenticada para leitura em vez de Pages publico.
