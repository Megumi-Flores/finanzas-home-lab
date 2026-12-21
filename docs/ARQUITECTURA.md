# Arquitectura y alcance

## Flujo
Navegador → Cloudflare Worker → clasificador determinístico → recuperación lexical de fichas → Gemini API → respuesta.

## Componentes
- `src/index.js`: UI, rutas HTTP, reglas, recuperación, integración Gemini.
- `src/knowledge.js`: fichas pequeñas con fuentes oficiales.
- `wrangler.toml`: configuración del Worker.
- `tests/TESTS.md`: casos de aceptación.

## Por qué no es un NAS físico
El Worker se ejecuta en infraestructura Cloudflare. La URL `workers.dev` es un endpoint público de aplicación, no un NAS con almacenamiento de archivos ni una red local. Puede presentarse académicamente como laboratorio virtual en la nube, describiendo honestamente la infraestructura.

## Límites de esta versión
- No existe integración autenticada con SUNAT, SBS ni bancos.
- No procesa archivos PDF todavía; los datos se ingresan manualmente.
- RAG lexical pequeño, no embeddings.
- Sin base de datos ni historial persistente: reduce almacenamiento de datos sensibles.
- No realiza scoring regulatorio ni aprobación crediticia.
- La calculadora es una estimación de cuota, no cálculo contractual de TCEA.
