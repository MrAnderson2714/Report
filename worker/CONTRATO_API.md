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

## Extensão obrigatória v1.8.13: persistência da DATA ATUALIZAÇÃO

O POST /publish recebe `publicationMetadata` com `schemaVersion`, `maxSourceModifiedAt` (ISO 8601), `files` (`name`, `sourceModifiedAt`) e `publishedBy`. O backend DEVE validar datas, nomes, sessão e autorização, gravar `data/base.json` e `data/publication.json` no mesmo commit Git (Git Trees API), usando o SHA atual da branch para impedir conflitos. Definir `publishedAt` no servidor após confirmação. Retornar `metadataPublished: true` SOMENTE se ambos os arquivos estiverem no commit confirmado. Caso contrário, responder erro, sem confirmar publicação. Não confiar em datas inventadas nem em metadados de cliente não validados. O frontend lê `data/publication.json` com `cache: no-store` a cada carregamento. O Worker atual é externo e precisa ser adaptado separadamente; este repositório não inclui seu código.

## Compatibilidade v1.8.14 com Worker legado

O frontend aceita `POST /publish` com HTTP 2xx e JSON contendo `commit` string nao vazia para confirmar apenas a publicacao de `data/base.json`. `metadataPublished: true` confirma adicionalmente os metadados compartilhados. Ausencia de `commit` e falha HTTP nao sao sucesso. A data fica em `localStorage` no navegador que publicou quando o Worker nao atualiza `data/publication.json`. Para sincronizacao entre dispositivos, implementar publicacao atomica dos dois arquivos no Worker, conforme a extensao v1.8.13 acima.

## v1.8.15 - requisito para DATA ATUALIZAÇÃO compartilhada

O Worker deve validar `publicationMetadata` enviado em `POST /publish`: `maxSourceModifiedAt` deve ser o máximo das datas ISO válidas em `files[].sourceModifiedAt`, nomes de arquivos e usuário devem ser validados; rejeitar datas ausentes/inválidas. Depois de autorizar e validar o payload, atualizar `data/base.json` e `data/publication.json` no mesmo commit (Git Trees API). Gravar JSON `{ "schemaVersion": 1, "maxSourceModifiedAt": "<ISO>", "files": [{"name":"<arquivo>","sourceModifiedAt":"<ISO>"}], "publishedBy":"<login>", "publishedAt":"<ISO do servidor>" }`. Retornar `{ "commit":"<SHA>", "metadataPublished":true }` apenas após commit atômico confirmado. Não declarar metadataPublished true quando apenas base.json for atualizado. O dashboard consulta `data/publication.json` sem cache; para um navegador diferente do publicador, não há fallback compartilhado sem esse commit.

## v1.8.19 - persistencia de DATA ATUALIZACAO (05/12/2026)
- Diagnostico: `data/publication.json` ja existe, mas Worker de producao nao incluido no pacote; `localStorage` nao e fonte compartilhada.
- `js/upload.js` exige `metadataPublished:true` para declarar publicacao completa; se base foi gravada isoladamente, orienta verificar commit antes de tentar novamente.
- Adicionado `worker/publication-persistence.js`: funcao de validacao de metadados e commit atomico de `data/base.json` e `data/publication.json` pela Git Trees API, para integrar ao Worker OAuth existente.
- **PENDENTE:** integrar a funcao no Worker de producao apos validacao de sessao, sem substituir o codigo de OAuth, e testar commit e leitura apos F5. Sem essa integracao a persistencia nao esta implementada em producao.
- Dados operacionais originais preservados.

No POST /publish autenticado: importar commitBaseAndPublication; chamar com token GitHub de servidor, owner, repo, branch, rows, metadata:body.publicationMetadata e login da sessao autenticada. Nao confiar em body.publishedBy. Responder resultado somente apos retorno da funcao.

## v1.8.20 - Worker integrado para persistencia atomica (05/12/2026)
- Origem: pacote v1.8.19 recebido, mais codigo real do Cloudflare Worker fornecido na conversa.
- `worker/worker.js`: preservados endpoints OAuth, sessao Bearer, KV e verificacao de escrita. `POST /publish` agora valida `publicationMetadata` e cria commit atomico para `data/base.json` e `data/publication.json` usando Git Trees API.
- `metadataPublished:true` so e retornado depois de atualizar a referencia da branch com sucesso.
- Nao alterar `data/publication.json` manualmente no pacote, pois a data deve ser gerada pelo upload real.
- O Worker deve ser publicado separadamente no Cloudflare; publicar apenas o ZIP no GitHub nao atualiza o Worker.
- Teste real de OAuth e publicacao no GitHub: NAO EXECUTADO.
