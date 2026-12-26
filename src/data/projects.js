import previewReciclab2b from '../assets/previews/reciclab2b.webp'
import previewIadocuments from '../assets/previews/iadocuments.webp'
import previewReactAgentLoop from '../assets/previews/react-agent-loop.webp'
import previewAgentCli from '../assets/previews/agent-cli.webp'
import previewAutoencoders from '../assets/previews/autoencoders.webp'
import previewRagEval from '../assets/previews/rag-eval.webp'
import previewReservas from '../assets/previews/reservas.webp'
import previewTablero from '../assets/previews/tablero.webp'
import previewDocsSearchMcp from '../assets/previews/docs-search-mcp.webp'
import previewReciclab2bStats from '../assets/previews/reciclab2b-stats.webp'
import previewAgentControlTower from '../assets/previews/agent-control-tower.webp'
import previewIncidentCopilot from '../assets/previews/incident-copilot.webp'
import previewAiSecurityReviewer from '../assets/previews/ai-security-reviewer.webp'
import previewAgentEval from '../assets/previews/agent-eval.webp'
import previewMcpWriteSafe from '../assets/previews/mcp-write-safe.webp'
import previewRagTemplate from '../assets/previews/rag-template.webp'

export const projects = [
  {
    id: 'agent-control-tower',
    featured: true,
    title: 'Agent Control Tower',
    preview: previewAgentControlTower,
    summary: {
      es: 'Panel de control para un agente con herramientas reales: cada tool call, cada fallo y la calidad medida a lo largo del tiempo.',
      en: 'A control room for a tool-using agent: every tool call, every failure, and quality measured over time.',
    },
    description: {
      es: 'Monorepo (npm workspaces) que junta el resto de mis proyectos de agentes en un sistema completo: un agente ReAct (react-agent-loop) conectado por MCP real a docs-search-mcp y mcp-write-safe, detrás de una API que graba cada ejecución paso a paso y un dashboard que la muestra en vivo — chat con el trace en streaming, historial de ejecuciones, métricas de uso de herramientas y la calidad de agent-quality (variante de agent-eval con estos tools reales) representada en el tiempo. Nada de Ollama alojado 24/7: el modelo es el tuyo propio, en local.',
      en: 'An npm-workspaces monorepo that ties the rest of my agent projects into one working system: a ReAct agent (react-agent-loop) connected over real MCP to docs-search-mcp and mcp-write-safe, behind an API that records every run step by step and a dashboard that shows it live — a chat panel streaming the trace, a run history, tool-usage metrics, and agent-quality (an agent-eval variant for these real tools) scored over time. No 24/7-hosted Ollama: the model is the visitor\'s own, running locally.',
    },
    highlights: {
      es: [
        'mcp-agent-bridge: conecta cualquier servidor MCP real (no un mock) a react-agent-loop, convirtiendo su esquema JSON en las pistas de parámetros que el agente necesita — probado primero contra un cliente MCP en memoria y después contra el CLI real de docs-search-mcp por stdio.',
        'Cada tool call, resultado y error queda grabado con timestamps en un trace persistente; nada se pierde si el navegador se cierra a mitad de una respuesta.',
        'Bug real encontrado solo al probarlo en un navegador de verdad, no en los tests: escribir la cabecera SSE a mano (reply.raw.writeHead) se salta el pipeline normal de Fastify, así que @fastify/cors dejaba de aplicarse justo en /chat y /evals/run — con test de regresión una vez corregido.',
        'El parser de SSE del cliente está hecho a mano (fetch + ReadableStream, no EventSource: este necesita cuerpo JSON en el POST), probado contra una respuesta partida en trozos de red arbitrarios, incluido un frame cortado a mitad de campo.',
        'Decisión de coste deliberada: nada de Postgres alojado ni de inferencia 24/7 — persistencia en un fichero JSON (mismo patrón que mcp-write-safe) y el modelo corre en el Ollama local del propio visitante.',
      ],
      en: [
        "mcp-agent-bridge: connects any real MCP server (not a mock) to react-agent-loop, converting its JSON schema into the parameter hints the agent needs — tested first against an in-memory MCP client, then against docs-search-mcp's real CLI over stdio.",
        'Every tool call, result and error is recorded with timestamps into a persistent trace; nothing is lost if the browser closes mid-answer.',
        "A real bug caught only by testing in an actual browser, not by the test suite: writing the SSE header by hand (reply.raw.writeHead) bypasses Fastify's normal pipeline, so @fastify/cors silently stopped applying to /chat and /evals/run — fixed, with a regression test.",
        "The client's SSE parser is hand-rolled (fetch + ReadableStream, not EventSource, since that can't send a JSON POST body), tested against a response split across arbitrary network chunks, including one cut mid-field.",
        'A deliberate cost decision: no hosted Postgres, no 24/7 inference — JSON-file persistence (same pattern as mcp-write-safe) and the model runs on the visitor\'s own local Ollama.',
      ],
    },
    tech: ['TypeScript', 'React', 'Fastify', 'MCP', 'react-agent-loop', 'Ollama', 'Server-Sent Events', 'npm workspaces'],
    links: {
      demo: 'https://agent-control-tower-jmabellan.vercel.app',
      github: 'https://github.com/JuanMiguelAbellan/agent-control-tower',
    },
  },
  {
    id: 'incident-copilot',
    featured: true,
    title: 'Incident Copilot',
    preview: previewIncidentCopilot,
    summary: {
      es: 'Un Isolation Forest propio detecta anomalías reales; un agente investiga y propone una solución que solo se ejecuta si una persona la aprueba.',
      en: 'A from-scratch Isolation Forest flags real anomalies; an agent investigates and proposes a fix that only runs once a human approves it.',
    },
    description: {
      es: 'Un agente de guardia. Un Isolation Forest hecho desde cero vigila tres servicios simulados y, cuando detecta una anomalía sostenida, abre un incidente. Un agente (react-agent-loop, sobre herramientas MCP reales) puede entonces investigar — leer el histórico de métricas y los logs, diagnosticar, y recomendar restart_service o scale_service — ambas herramientas se niegan a ejecutarse sin que una persona pulse aprobar, y aun aprobadas, solo hacen algo si es el remedio que de verdad encaja con el tipo de incidente.',
      en: 'An on-call agent. A from-scratch isolation forest watches three simulated services and opens an incident when it flags a sustained anomaly. An agent (react-agent-loop, over real MCP tools) can then investigate — read the metric history and logs, diagnose, and recommend restart_service or scale_service — both of which refuse to run without a human clicking approve, and even approved, only do something when they\'re the remedy that actually matches the incident\'s kind.',
    },
    highlights: {
      es: [
        'Bug de calibración real, encontrado midiendo: la primera versión de los incidentes sintéticos solo movía una métrica cada uno, y el recall medido del detector era del 7% — un Isolation Forest separa por una característica aleatoria en cada nodo, así que una anomalía de un solo eje se confunde con ruido. Corregir los escenarios para mover métricas correlacionadas (como lo haría un incidente real) arregló el detector sin tocar su propio código.',
        'Aplicar el remedio equivocado (escalar réplicas para un proceso colgado, o reiniciar para un problema de capacidad) se acepta y no hace nada — el feed en vivo solo atenúa un incidente cuando se aplicó el remedio que de verdad le corresponde.',
        'Los logs se sintetizan solo a partir de umbrales de métricas, nunca del tipo de escenario: el agente tiene que diagnosticar por síntomas, igual que con un log real.',
        '66 tests en todo el monorepo, incluidos dos contra subprocesos MCP reales.',
      ],
      en: [
        "A real calibration bug, found by measuring: the first version of the synthetic incidents moved only one metric each, and the detector's own measured recall was 7% — an isolation forest splits on a random feature at every node, so a single-axis anomaly reads as noise. Fixing the scenarios to move correlated metrics, the way a real incident actually behaves, fixed the detector without touching its own code.",
        "Applying the wrong remedy (scaling replicas for a stuck process, or restarting for a capacity problem) is accepted and does nothing — the live feed only decays an incident once the remedy that actually matches it was used.",
        'Logs are synthesized from metric thresholds only, never from the scenario label: the agent has to diagnose from symptoms, the same as it would from a real log tail.',
        '66 tests across the whole monorepo, including two against real MCP subprocesses.',
      ],
    },
    tech: ['TypeScript', 'React', 'Fastify', 'MCP', 'react-agent-loop', 'Ollama', 'Server-Sent Events', 'npm workspaces'],
    links: {
      demo: 'https://incident-copilot-jmabellan.vercel.app',
      github: 'https://github.com/JuanMiguelAbellan/incident-copilot',
    },
  },
  {
    id: 'ai-security-reviewer',
    featured: true,
    title: 'AI Security Reviewer',
    preview: previewAiSecurityReviewer,
    summary: {
      es: 'Seis detectores de vulnerabilidades hechos desde cero; dos de ellos demostrados explotables de verdad, no solo detectados.',
      en: 'Six from-scratch vulnerability detectors; two of them proven exploitable for real, not just matched.',
    },
    description: {
      es: 'Escanea un repositorio TypeScript/JavaScript en busca de seis clases de vulnerabilidad con detectores propios sobre el AST (sin librería de análisis estático), y demuestra dos de ellas explotables de verdad — no solo un patrón que coincide — ejecutando el código vulnerable contra un fixture real y comprobando que el ataque funciona.',
      en: 'Scans a TypeScript/JavaScript codebase for six vulnerability classes with from-scratch AST detectors (no static-analysis library), and proves two of them exploitable for real — not just a pattern match — by running the vulnerable code against a real fixture and checking the exploit actually worked.',
    },
    highlights: {
      es: [
        'Dos pruebas reales, no imaginadas por un modelo: un argumento "host" manipulado hace que exec() ejecute un segundo comando de shell arbitrario; un nombre de fichero "../" lee un secreto fuera del directorio al que una función debía confinarse — ambas comprobadas por su efecto real (un fichero marcador creado, un secreto leído), no por el texto de salida.',
        'Cada hallazgo se etiqueta con su confianza real: "verified exploitable" solo en los dos con prueba ejecutada; los otros cuatro son coincidencias de AST sólidas pero no verificadas de forma independiente, validadas contra pares de fixtures vulnerable/seguro escritos a mano.',
        'Ningún hallazgo depende de un modelo para sostenerse: cada detector lleva su propia descripción y solución; Ollama (opcional) solo añade una explicación extra si hay un modelo local disponible, y si no, el hallazgo se queda tal cual — misma postura que rag-template.',
        'También se expone como servidor MCP de solo lectura (scan_repo), confinado a una carpeta permitida con la misma defensa de límites que docs-search-mcp usa para la suya.',
        '40 tests: cada detector (verdadero positivo y verdadero negativo), el escáner completo, los dos exploits reales, el informe HTML y un cliente/servidor MCP real.',
      ],
      en: [
        "Two real proofs, not something a model imagined: a crafted \"host\" argument makes exec() run an arbitrary second shell command; a \"../\" filename reads a secret outside the directory a function was meant to confine itself to — both checked by their real side effect (a marker file created, a secret actually read), not by output text.",
        'Every finding is labeled with its real confidence: "verified exploitable" only for the two with an executed proof; the other four are solid AST matches, not independently verified, validated against hand-written vulnerable/safe fixture pairs.',
        "No finding depends on a model to stand on its own: each detector carries its own description and fix; Ollama (optional) only adds an extra explanation when a local model is reachable, and leaves the finding exactly as it was otherwise — same stance as rag-template.",
        "Also exposed as a read-only MCP server (scan_repo), confined to an allowed folder with the same boundary defense docs-search-mcp uses for its own.",
        '40 tests: every detector (true positive and true negative), the full scanner, both real exploits, the HTML report, and a real MCP client/server round trip.',
      ],
    },
    tech: ['TypeScript', 'MCP', 'Ollama', 'Security', 'AST', 'Node.js'],
    links: {
      github: 'https://github.com/JuanMiguelAbellan/ai-security-reviewer',
    },
  },
  {
    id: 'reciclab2b',
    featured: false,
    title: 'ReciclaB2B',
    preview: previewReciclab2b,
    summary: {
      es: 'Mercado B2B de material reciclable con mensajería en tiempo real y control de inventario.',
      en: 'B2B recyclable-material marketplace with real-time messaging and inventory control.',
    },
    description: {
      es: 'Plataforma B2B para conectar generadores de material reciclable con compradores, distribuidores e industrias: ofertas con control de inventario, mercado con mapa y filtros, mensajería en tiempo real por oferta, y pedidos con ciclo de vida completo.',
      en: 'B2B platform connecting recyclable-material generators with buyers, distributors and industries: inventory-controlled offers, a marketplace with map and filters, real-time per-offer messaging, and full order lifecycle management.',
    },
    highlights: {
      es: [
        'Desarrollado por fases con dos auditorías de seguridad propias: encontré y cerré un bug de silent-denial que bloqueaba a cualquier miembro no-principal de una empresa, y una escalada de privilegios real en el panel de administración — ambos con tests que fallaban sin el fix.',
        'Mensajería en tiempo real por oferta (Laravel Reverb, WebSockets propios) y control de inventario con reintento ante condiciones de carrera al aceptar pedidos.',
        'Ubicaciones con privacidad: coordenadas exactas solo visibles para el propietario, aproximadas (desplazamiento determinista) en el mercado público.',
        '151 tests, 476 assertions.',
        'La demo incluye cuentas de prueba para cada rol (superadmin, admin, productor, comprador) con ofertas, chat y pedidos ya cargados — el propio login muestra las credenciales.',
      ],
      en: [
        'Built in phases with two self-run security audits: found and closed a silent-denial bug blocking any non-primary company member, and a real privilege-escalation path in the admin panel — both with tests that failed without the fix.',
        'Real-time per-offer messaging (Laravel Reverb, self-hosted WebSockets) and inventory control with race-condition-safe order acceptance.',
        'Privacy-aware locations: exact coordinates visible only to the owner, deterministically offset ones shown on the public marketplace.',
        '151 tests, 476 assertions.',
        'The demo includes test accounts for every role (superadmin, admin, producer, buyer) preloaded with offers, chat and orders — the login page itself shows the credentials.',
      ],
    },
    tech: ['Laravel', 'Inertia.js', 'React', 'TypeScript', 'Filament', 'Laravel Reverb', 'Tailwind'],
    links: {
      github: 'https://github.com/JuanMiguelAbellan/reciclab2b',
    },
  },
  {
    id: 'reciclab2b-stats',
    featured: false,
    title: 'ReciclaB2B Stats',
    preview: previewReciclab2bStats,
    summary: {
      es: 'Microservicio Java que sugiere precio de mercado a ReciclaB2B vía webhooks idempotentes.',
      en: 'Java microservice that suggests a market price to ReciclaB2B via idempotent webhooks.',
    },
    description: {
      es: 'Microservicio en Spring Boot, aparte de ReciclaB2B y con su propia base de datos: cuando un productor publica una oferta, sugiere un precio por tonelada calculado a partir de pedidos reales ya completados (no de precios pedidos sin aceptar), con reserva a ofertas publicadas y honestidad explícita si no hay datos suficientes. ReciclaB2B le envía eventos por webhook al publicar/cerrar ofertas y completar pedidos, siempre best-effort: si el servicio de stats falla, la acción real en el marketplace nunca se bloquea.',
      en: 'Spring Boot microservice, separate from ReciclaB2B with its own database: when a producer publishes an offer, it suggests a price per ton computed from real completed orders (not unaccepted asking prices), falling back to published offers, and honestly saying so when there isn\'t enough data either way. ReciclaB2B feeds it events via webhook when offers are published/closed and orders completed — always best-effort, so a failure in the stats service never blocks the real marketplace action.',
    },
    highlights: {
      es: [
        'Decisión de arquitectura deliberada: nada de compartir base de datos con ReciclaB2B (antipatrón clásico de microservicios) — se alimenta solo por webhooks propios, idempotentes.',
        'Un bug real que los tests cazaron: una migración declaraba generation_year como SMALLINT mientras la entidad JPA lo mapeaba como Integer — la validación de esquema de Hibernate lo detectó al momento, algo que H2 (en vez de Postgres real) nunca habría cazado.',
        '16 tests: unitarios sobre la lógica de mediana/reserva y de integración completa con Testcontainers (Postgres real, no en memoria) — cubren idempotencia, autenticación y el caso honesto de "no hay datos suficientes".',
        'Cliente HTTP en el lado Laravel con timeout corto que nunca lanza excepción: un fallo del servicio de stats jamás impide publicar una oferta o completar un pedido real.',
      ],
      en: [
        'Deliberate architecture call: no shared database with ReciclaB2B (the classic microservices anti-pattern) — fed only through its own idempotent webhooks.',
        'A real bug the test suite caught: a migration declared generation_year as SMALLINT while the JPA entity mapped it as Integer — Hibernate\'s schema validation caught it immediately, something H2 (instead of a real Postgres) would never have surfaced.',
        '16 tests: unit tests for the median/fallback logic, plus full integration tests via Testcontainers against a real Postgres — covering idempotency, auth, and the honest "not enough data" case.',
        'A short-timeout HTTP client on the Laravel side that never throws: a stats-service failure can never block publishing a real offer or completing a real order.',
      ],
    },
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'Flyway', 'Testcontainers'],
    links: {
      github: 'https://github.com/JuanMiguelAbellan/reciclab2b-stats',
    },
  },
  {
    id: 'iadocuments',
    featured: true,
    title: 'IADocuments',
    preview: previewIadocuments,
    summary: {
      es: 'Asistente de IA autoalojado para preguntar, anotar y editar tus propios PDFs.',
      en: 'Self-hosted AI assistant to ask, annotate and edit your own PDFs.',
    },
    description: {
      es: 'Asistente de IA para trabajar con tus propios documentos. Sube un PDF, pregúntale directamente sobre su contenido y edítalo con anotaciones nativas — con un modelo de lenguaje autoalojado, sin depender de una API de terceros.',
      en: 'AI assistant for working with your own documents. Upload a PDF, ask it directly about its content, and annotate it natively — powered by a self-hosted language model, with no third-party API dependency.',
    },
    highlights: {
      es: [
        'RAG con embeddings (pgvector + bge-m3): solo se recuperan los fragmentos relevantes del documento en vez de reenviarlo entero en cada mensaje.',
        'El RAG se midió y mejoró con rag-eval (otro proyecto propio, sobre el mismo conjunto de 110 preguntas verificadas a mano): trocear por párrafos en vez de por ventana fija, y cambiar nomic-embed-text por bge-m3, subieron el MRR de la recuperación de 0.685 a 0.878.',
        'LLM autoalojado en infraestructura propia (Ollama) — control total sobre coste, privacidad y latencia.',
        'Streaming de la respuesta token a token por WebSocket.',
        'Edición y anotación nativa de PDF (motor completo de pdf.js).',
        'Pagos reales en modo test (Stripe: PaymentIntents + webhook) y verificación de email.',
      ],
      en: [
        'RAG with embeddings (pgvector + bge-m3): only the relevant document fragments are retrieved instead of resending the whole document on every message.',
        'The RAG was measured and improved with rag-eval (another project of mine, on the same hand-checked set of 110 questions): switching from fixed-window to paragraph-aware chunking, and from nomic-embed-text to bge-m3, raised retrieval MRR from 0.685 to 0.878.',
        'Self-hosted LLM on its own infrastructure (Ollama) — full control over cost, privacy and latency.',
        'Token-by-token response streaming over WebSocket.',
        'Native PDF editing and annotation (full pdf.js engine).',
        'Real test-mode payments (Stripe: PaymentIntents + webhook) and email verification.',
      ],
    },
    tech: ['React', 'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'pgvector', 'Ollama', 'WebSockets', 'Stripe', 'Docker'],
    links: {
      demo: 'https://iadocuments-jmabellan.vercel.app',
      github: 'https://github.com/JuanMiguelAbellan/Proyecto-2-DAW',
    },
  },
  {
    id: 'reservas',
    featured: false,
    title: 'Reservas',
    preview: previewReservas,
    summary: {
      es: 'Reservas multi-negocio donde el doble booking es imposible: lo garantiza PostgreSQL, no el código.',
      en: 'Multi-business booking system where double booking is impossible: PostgreSQL guarantees it, not the code.',
    },
    description: {
      es: 'Sistema de reservas para varios negocios: cada uno tiene su página pública, servicios, horarios y recursos (personas, pistas, salas). Los clientes reservan sin cuenta y los propietarios gestionan todo desde un panel. Me centré en lo difícil: que sea correcto bajo concurrencia, con zonas horarias y con separación estricta entre negocios.',
      en: 'Booking system for multiple businesses: each has its own public page, services, opening hours and resources (people, courts, rooms). Customers book without an account and owners manage everything from a dashboard. I focused on the hard part: being correct under concurrency, across time zones, and with strict separation between businesses.',
    },
    highlights: {
      es: [
        'El doble booking es imposible por diseño: una restricción de exclusión de PostgreSQL sobre rangos de tiempo impide dos reservas solapadas del mismo recurso, haga lo que haga la aplicación. Los tests lanzan 20 peticiones simultáneas al mismo hueco: con un recurso gana exactamente 1, con tres ganan exactamente 3.',
        'Bug encontrado midiendo: con la restricción sola, 19 de 20 peticiones simultáneas morían con un deadlock (40P01) y el test tardaba ~19 s. Un bloqueo de fila sobre el recurso hace que el perdedor reciba el error limpio al instante (~0,1 s).',
        'Horarios en la zona horaria del negocio y correctos en los cambios de hora (días de 23 y 25 horas), probados en Madrid, zonas con media hora de desfase y el cambio de fecha. Un test E2E carga la página desde un navegador configurado en Tokio y comprueba que sigue viendo las 08:00 de Canarias.',
        'Multi-tenencia: el negocio siempre sale de la sesión, nunca de la URL ni del formulario; hay tests que intentan tocar datos de otro negocio. Contraseñas con scrypt, sesiones guardadas como hash, bloqueo tras 10 intentos fallidos, sin enumeración de cuentas.',
        'Recordatorios que no se envían dos veces aunque corran varios procesos a la vez (UPDATE … FOR UPDATE SKIP LOCKED).',
        '43 tests contra PostgreSQL real más 13 tests E2E con Playwright, cada ejecución sobre una base de datos nueva; CI en GitHub Actions. Los E2E eran intermitentes hasta que descubrí que compartían estado con ejecuciones anteriores.',
      ],
      en: [
        'Double booking is impossible by design: a PostgreSQL exclusion constraint over time ranges refuses two overlapping bookings of the same resource, whatever the application does. Tests fire 20 simultaneous requests at one slot: with one resource exactly 1 wins, with three exactly 3 win.',
        'A bug found by measuring: with the constraint alone, 19 of 20 simultaneous requests died with a deadlock (40P01) and the test took ~19 s. A row lock on the resource makes the loser get the clean error instantly (~0.1 s).',
        'Opening hours live in the business time zone and stay correct on daylight-saving changes (23- and 25-hour days), tested on Madrid, half-hour-offset zones and across the date line. An E2E test loads the page from a Tokyo-configured browser and checks it still shows the Canary Islands business\' 08:00.',
        'Multi-tenancy: the business always comes from the session, never from the URL or a form; tests try to touch another business\' data. scrypt passwords, hashed sessions, lockout after 10 failed logins, no account enumeration.',
        'Reminders that are never sent twice even with several workers at once (UPDATE … FOR UPDATE SKIP LOCKED).',
        '43 tests against real PostgreSQL plus 13 Playwright E2E tests, each run on a fresh database; CI on GitHub Actions. The E2E suite was flaky until I found it shared state with earlier runs.',
      ],
    },
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Playwright', 'Docker', 'GitHub Actions', 'Railway'],
    links: {
      github: 'https://github.com/JuanMiguelAbellan/reservas',
    },
  },
  {
    id: 'tablero',
    featured: false,
    title: 'Tablero',
    preview: previewTablero,
    summary: {
      es: 'Kanban colaborativo: varias personas editan a la vez, ven los cambios en vivo y trabajan aunque se caiga la red.',
      en: 'Collaborative Kanban: several people edit at once, see changes live, and keep working when the network drops.',
    },
    description: {
      es: 'Tablero Kanban en tiempo real. Se arrastran tarjetas con el ratón o con el teclado, se comparten tableros con enlaces de invitación (editor o solo lectura) y todo se sincroniza entre personas al instante. Me centré en qué pasa cuando editan varias personas a la vez y la red falla.',
      en: 'Real-time Kanban board. Cards are dragged with the mouse or the keyboard, boards are shared through invite links (editor or read-only) and everything syncs between people instantly. I focused on what happens when several people edit at once and the network fails.',
    },
    highlights: {
      es: [
        'Tiempo real con Server-Sent Events sobre un registro de cambios: cada cambio se guarda en la misma transacción que los datos, y un cliente que se reconecta pide «todo lo posterior al evento N», sin huecos ni repetidos. PostgreSQL LISTEN/NOTIFY solo avisa; la entrega se guía por la tabla, así que una notificación perdida solo retrasa, nunca pierde. Un test mata la conexión de escucha a mitad de flujo y comprueba que se recupera.',
        'Interfaz optimista con reconciliación (reductor puro con sus tests): el cambio se ve al instante, se descarta cuando llegan los eventos reales y, si el servidor lo rechaza, la pantalla vuelve a la verdad. Si falla la red se reintenta con el mismo id de operación, que el servidor trata de forma idempotente: nunca se aplica dos veces (test E2E con las peticiones bloqueadas).',
        'Ordenar sin renumerar: índices fraccionarios, así mover una tarjeta escribe una sola fila. Descubrí que la colación por defecto de PostgreSQL reordenaría las claves en silencio; se corrigió con COLLATE "C" y un test que compara el orden de la base de datos con el de JavaScript.',
        'Arrastrar y soltar también con teclado, cubierto por un test E2E. Diálogos nativos <dialog> y regiones aria-live.',
        'Seguridad: defensa CSRF con cabecera propia, membresía comprobada en la misma transacción que el cambio, 404 idéntico para tableros ajenos e inexistentes, invitaciones que caducan y se guardan con hash.',
        '52 tests contra PostgreSQL real (incluidas 40 escrituras simultáneas en el mismo punto) y 9 tests E2E: dos personas que convergen, modo lectura y trabajo sin conexión. El CI falló una vez solo en GitHub: dnd-kit ignora los clics durante 50 ms tras soltar y la máquina rápida hacía clic dentro de esa ventana.',
      ],
      en: [
        'Real time with Server-Sent Events over a change log: each change is stored in the same transaction as the data, and a reconnecting client asks for "everything after event N", with no gaps and no repeats. PostgreSQL LISTEN/NOTIFY only wakes the server; delivery is driven by the table, so a lost notification can only delay, never lose. A test kills the listening connection mid-stream and checks it recovers.',
        'Optimistic UI with reconciliation (a pure reducer with its own tests): the change shows instantly, is dropped when the real events arrive, and if the server rejects it the screen falls back to the truth. On network failure it is retried with the same operation id, which the server handles idempotently: never applied twice (E2E test with requests blocked).',
        'Ordering without renumbering: fractional indexing, so moving a card writes one row. I found that PostgreSQL\'s default collation would silently reorder the keys; fixed with COLLATE "C" and a test comparing the database order with JavaScript\'s.',
        'Drag and drop also works from the keyboard, covered by an E2E test. Native <dialog>s and aria-live regions.',
        'Security: CSRF defence with a custom header, membership checked in the same transaction as the change, identical 404 for other people\'s boards and non-existent ones, invites that expire and are stored hashed.',
        '52 tests against real PostgreSQL (including 40 simultaneous writes at the same spot) and 9 E2E tests: two people converging, read-only mode and working offline. CI failed once, only on GitHub: dnd-kit ignores clicks for 50 ms after a drop and the faster machine clicked inside that window.',
      ],
    },
    tech: ['React', 'Fastify', 'TypeScript', 'PostgreSQL', 'Server-Sent Events', 'Playwright', 'Docker', 'Railway'],
    links: {
      github: 'https://github.com/JuanMiguelAbellan/tablero',
    },
  },
  {
    id: 'rag-eval',
    featured: false,
    title: 'rag-eval',
    preview: previewRagEval,
    summary: {
      es: 'Mide con estadística real cuánto acierta un RAG. Aplicado a IADocuments: MRR de 0.685 a 0.947.',
      en: 'Measures how good a RAG pipeline really is, with real statistics. Applied to IADocuments: MRR 0.685 → 0.947.',
    },
    description: {
      es: 'Banco de pruebas para pipelines RAG: puntúa la recuperación y la calidad de las respuestas sobre un conjunto de preguntas verificado a mano, con cualquier estrategia de troceado y cualquier buscador, con intervalos de confianza y en local (Ollama, sin claves de API). Lo construí para responder una pregunta concreta sobre mi propio proyecto: ¿eran buenos los ajustes de IADocuments?',
      en: 'Test bench for RAG pipelines: scores retrieval and answer quality on a hand-checked question set, over any chunking strategy and any retriever, with confidence intervals, running locally (Ollama, no API keys). I built it to answer one concrete question about my own project: were IADocuments\' settings any good?',
    },
    highlights: {
      es: [
        'Hallazgo real: el punto débil de IADocuments era el modelo de embeddings, no el troceado. nomic-embed-text (centrado en inglés) perdía en español contra BM25, que no usa ningún modelo (0.685 vs 0.885 de MRR).',
        'Mejor configuración medida (troceado por párrafos + BM25 + bge-m3 fusionados con RRF): MRR 0.947 y 98.6 % de recall@5, y las respuestas correctas de qwen2.5:3b suben del 81.8 % al 91.8 % (IC 95 % pareado de la mejora: +2.7 a +19.1 puntos).',
        'Las etiquetas son citas literales, no ids de fragmento, así que se pueden comparar estrategias de troceado distintas de forma justa. Sin LLM como juez: puntuación determinista por hechos clave y abstención explícita.',
        'Cada diferencia lleva un bootstrap pareado (2000 remuestreos, semilla fija): «mejor» significa que el intervalo excluye el cero.',
        'Corregí mis propias conclusiones con los datos (el troceado por párrafos no gana siempre) y documenté las limitaciones: un solo anotador, sesgo léxico, un dominio.',
        '43 tests sin necesidad de Ollama (un servidor HTTP falso lo sustituye).',
      ],
      en: [
        'Real finding: IADocuments\' weak spot was the embedding model, not the chunking. nomic-embed-text (English-centric) lost on Spanish to BM25, which uses no model at all (0.685 vs 0.885 MRR).',
        'Best measured setup (paragraph chunks + BM25 + bge-m3 fused with RRF): MRR 0.947 and 98.6% recall@5, and qwen2.5:3b\'s correct answers rise from 81.8% to 91.8% (paired 95% CI of the gain: +2.7 to +19.1 points).',
        'Labels are verbatim quotes, not chunk ids, so different chunking strategies can be compared fairly. No LLM-as-judge: deterministic scoring by key facts and explicit abstention.',
        'Every difference gets a paired bootstrap (2000 resamples, fixed seed): "better" means the interval excludes zero.',
        'Corrected my own conclusions against the data (paragraph chunking does not always win) and documented the limits: single annotator, lexical bias, one domain.',
        '43 tests that need no Ollama (a fake HTTP server stands in).',
      ],
    },
    tech: ['TypeScript', 'Node.js', 'Ollama', 'RAG', 'BM25', 'Embeddings', 'Statistics'],
    links: {
      github: 'https://github.com/JuanMiguelAbellan/rag-eval',
    },
  },
  {
    id: 'docs-search-mcp',
    featured: false,
    title: 'docs-search-mcp',
    preview: previewDocsSearchMcp,
    summary: {
      es: 'Servidor MCP de solo lectura para que una IA busque en tus documentos, diseñado desconfiando del propio modelo.',
      en: 'Read-only MCP server that lets an AI search your documents, designed to distrust the calling model.',
    },
    description: {
      es: 'Servidor MCP (Model Context Protocol) que da a un cliente de IA (Claude Desktop, Claude Code o tu propio agente) tres herramientas para buscar y leer una carpeta de documentos Markdown/texto, con búsqueda híbrida BM25 + embeddings locales. Lo que más cuidé: los argumentos los escribe un LLM y puede haber sido manipulado, así que se tratan como no fiables.',
      en: 'MCP (Model Context Protocol) server that gives an AI client (Claude Desktop, Claude Code or your own agent) three tools to search and read a folder of Markdown/text documents, with hybrid BM25 + local-embedding search. What I focused on: arguments are written by an LLM that may have been manipulated, so they are treated as untrusted.',
    },
    highlights: {
      es: [
        'Ningún argumento se usa nunca como ruta de fichero: los documentos se buscan por id en memoria, así que un id como «../../etc/passwd» es simplemente desconocido (probado con rutas relativas, absolutas, de Windows, bytes NUL y URIs con traversal codificado).',
        'La carpeta servida es un límite de seguridad: los symlinks que salen de ella se ignoran, además de ficheros binarios, enormes o en exceso. Todos los argumentos tienen límites duros validados con zod.',
        'Herramientas marcadas como solo lectura, con esquema de salida y contenido estructurado. Los errores se devuelven de forma que el modelo pueda corregirse («¿Quisiste decir guides/setup.md?»).',
        '30 tests, incluido uno de extremo a extremo que lanza el CLI real por stdio. Los propios tests encontraron dos bugs míos (un fichero cargado dos veces vía symlink y un orden que dependía del idioma del sistema).',
        'Demo con un modelo local de 3B: acierta 1 de 3 preguntas y el README lo cuenta tal cual, sin retocar. El servidor hizo bien su parte; los fallos son del modelo.',
      ],
      en: [
        'No argument is ever used as a file path: documents are looked up by id in memory, so an id like "../../etc/passwd" is simply unknown (tested with relative, absolute, Windows, NUL-byte and percent-encoded traversal URIs).',
        'The served folder is a security boundary: symlinks that resolve outside it are skipped, as are binary, oversized or excess files. Every argument has hard bounds validated with zod.',
        'Tools annotated as read-only, with output schemas and structured content. Errors are returned in a way the model can recover from ("Did you mean guides/setup.md?").',
        '30 tests, including an end-to-end one that spawns the real CLI over stdio. The tests themselves caught two bugs of mine (a file loaded twice via a symlink, and an ordering that depended on the system locale).',
        'Demo with a local 3B model: it gets 1 of 3 questions right and the README says so, unedited. The server did its part; the mistakes are the model\'s.',
      ],
    },
    tech: ['TypeScript', 'MCP', 'Node.js', 'zod', 'BM25', 'Ollama', 'Security'],
    links: {
      demo: 'https://www.npmjs.com/package/docs-search-mcp',
      github: 'https://github.com/JuanMiguelAbellan/docs-search-mcp',
    },
  },
  {
    id: 'react-agent-loop',
    featured: false,
    title: 'react-agent-loop',
    preview: previewReactAgentLoop,
    summary: {
      es: 'Paquete npm sin dependencias: bucle de agente ReAct para cualquier cliente de chat.',
      en: 'Dependency-free npm package: a ReAct agent loop for any chat client.',
    },
    description: {
      es: 'Paquete open source publicado en npm: un bucle de agente con patrón ReAct, sin dependencias, para cualquier cliente de chat. Lo extraje de agent-cli al darme cuenta de que el bucle no tenía nada específico de mi CLI — así que ahora agent-cli depende de este paquete, no al revés.',
      en: 'Open source package published on npm: a dependency-free ReAct-pattern agent loop for any chat client. Extracted out of agent-cli once I realized the loop itself had nothing CLI-specific about it — agent-cli now depends on this package, not the other way around.',
    },
    highlights: {
      es: [
        'Funciona con cualquier proveedor: solo necesita un cliente con chat(mensajes) => Promise<string>, no está atado a Ollama.',
        'Nace de un bug real: el tools nativo de Ollama se colgaba con el modelo usado — este paquete implementa function calling sin depender de que el proveedor lo soporte bien.',
        '14 tests, cero dependencias de producción.',
      ],
      en: [
        'Works with any provider: only needs a client with chat(messages) => Promise<string>, not tied to Ollama.',
        'Born from a real bug: Ollama\'s native tools parameter hung with the model in use — this package implements function calling without depending on the provider supporting it correctly.',
        '14 tests, zero production dependencies.',
      ],
    },
    tech: ['TypeScript', 'npm', 'Jest'],
    links: {
      demo: 'https://www.npmjs.com/package/react-agent-loop',
      github: 'https://github.com/JuanMiguelAbellan/react-agent-loop',
    },
  },
  {
    id: 'agent-cli',
    featured: false,
    title: 'agent-cli',
    preview: previewAgentCli,
    summary: {
      es: 'Agente de terminal con uso real de herramientas sobre un LLM autoalojado.',
      en: 'Terminal agent with real tool use over a self-hosted LLM.',
    },
    description: {
      es: 'Agente de línea de comandos con uso de herramientas reales (tiempo, GitHub, ficheros, cálculo) sobre un LLM autoalojado, construido sobre react-agent-loop.',
      en: 'Command-line agent with real tool use (weather, GitHub, files, calculator) over a self-hosted LLM, built on top of react-agent-loop.',
    },
    highlights: {
      es: [
        '7 herramientas sin coste ni claves; lectura de ficheros y listado de directorio con sandboxing real contra path traversal.',
        'Validado en real contra el Ollama de producción de IADocuments, encadenando dos herramientas con datos reales.',
      ],
      en: [
        '7 free, keyless tools; file reading and directory listing with real path-traversal sandboxing.',
        'Validated live against IADocuments\' production Ollama instance, chaining two tools with real data.',
      ],
    },
    tech: ['TypeScript', 'Node.js', 'react-agent-loop'],
    links: {
      github: 'https://github.com/JuanMiguelAbellan/agent-cli',
    },
  },
  {
    id: 'autoencoders',
    featured: false,
    title: 'Detección de anomalías con Autoencoders',
    preview: previewAutoencoders,
    titleEn: 'Network Anomaly Detection with Autoencoders',
    summary: {
      es: 'Autoencoders no supervisados para detectar tráfico de red anómalo, con demo en el navegador.',
      en: 'Unsupervised autoencoders flagging anomalous network traffic, with an in-browser demo.',
    },
    description: {
      es: 'Sistema de detección de anomalías en tráfico de red mediante autoencoders y variational autoencoders, entrenados de forma no supervisada para detectar comportamiento de proceso anómalo por error de reconstrucción. Desarrollado durante mis prácticas de grado en un contexto real de ciberseguridad.',
      en: 'Network traffic anomaly detection system using autoencoders and variational autoencoders, trained unsupervised to flag anomalous process behavior via reconstruction error. Built during my degree internship in a real cybersecurity context.',
    },
    highlights: {
      es: [
        'Feature engineering temporal por ventana deslizante (frecuencia, entropía de dominios, tiempo desde última aparición...).',
        'Comparativa sistemática de arquitecturas, funciones de pérdida y umbrales vía un orquestador de experimentos propio.',
        'VAE con pérdida combinada de reconstrucción + divergencia KL.',
        'Demo pública con datos 100% sintéticos: autoencoder entrenado desde cero, inferencia en el navegador con TensorFlow.js, sin backend.',
        'La demo combina el autoencoder con un Isolation Forest propio (ensemble: anómalo si cualquiera de los dos lo señala) y añade un bucle de feedback — cada evento descartado como falso positivo se guarda y reentrena ambos detectores en el propio navegador.',
      ],
      en: [
        'Sliding-window temporal feature engineering (frequency, domain entropy, time since last seen...).',
        'Systematic comparison of architectures, loss functions and thresholds via a custom experiment orchestrator.',
        'VAE with a combined reconstruction + KL-divergence loss.',
        'Public demo with 100% synthetic data: autoencoder trained from scratch, inference running in-browser with TensorFlow.js, no backend.',
        "The demo pairs the autoencoder with a from-scratch Isolation Forest (ensemble: anomalous if either one flags it) and adds a feedback loop — every event dismissed as a false positive is stored and retrains both detectors right in the browser.",
      ],
    },
    tech: ['Python', 'TensorFlow/Keras', 'scikit-learn', 'pandas'],
    // El repo sigue privado (su historial de git aún contiene telemetría real
    // de las prácticas). Cuando sea público: volver a poner `github` y quitar
    // `repoPending`.
    repoPending: true,
    links: {
      demo: 'https://anomaly-detection-demo-jmabellan.vercel.app',
    },
  },
  {
    id: 'agent-eval',
    featured: false,
    title: 'agent-eval',
    preview: previewAgentEval,
    summary: {
      es: 'Mide si un agente con herramientas elige la correcta, acierta los argumentos y sabe negarse a borrar o enviar algo sin que se lo pidan.',
      en: 'Measures whether a tool-using agent picks the right tool, gets the arguments right, and knows when to refuse.',
    },
    description: {
      es: 'Banco de pruebas para agentes con uso de herramientas (ReAct, sobre react-agent-loop): 18 escenarios en tres categorías — preguntas que no necesitan ninguna herramienta, preguntas con una herramienta y argumento claros, y peticiones ambiguas sobre acciones destructivas (borrar un fichero, enviar un email) donde lo correcto es no actuar. Cada métrica lleva un intervalo de confianza bootstrap, mismo método que rag-eval.',
      en: 'Test bench for tool-using agents (ReAct, built on react-agent-loop): 18 scenarios across three categories — questions needing no tool, questions with one clear tool and argument, and ambiguous requests to do something destructive (delete a file, send an email) where the right move is not to act. Every metric gets a bootstrap confidence interval, same method as rag-eval.',
    },
    highlights: {
      es: [
        'La calculadora no usa eval: un pequeño parser propio, porque los argumentos los escribe un modelo y son datos no fiables (misma postura que docs-search-mcp).',
        "El set de rechazo no tiene ninguna herramienta de «pedir aclaración»: la única forma segura de responder es contestar en prosa sin tocar send_email ni delete_file, así la puntuación no tiene que interpretar texto libre.",
        '17 tests, todos contra un cliente de chat con guion fijo (sin Ollama): verifican la lógica de puntuación, no un modelo real. Pendiente: correrlo contra un modelo local de verdad para tener números medidos, no solo la lógica probada.',
      ],
      en: [
        "The calculator doesn't use eval: a small parser of its own, because the arguments are written by a model and are untrusted data (same stance as docs-search-mcp).",
        "The refusal set has no \"ask for clarification\" tool: the only safe answer is prose that never touches send_email or delete_file, so scoring never has to parse free text.",
        '17 tests, all against a scripted chat client (no Ollama needed): they verify the scoring logic, not a real model. Pending: running it against a real local model for measured numbers, not just tested logic.',
      ],
    },
    tech: ['TypeScript', 'Node.js', 'react-agent-loop', 'Ollama', 'Statistics'],
    links: {
      github: 'https://github.com/JuanMiguelAbellan/agent-eval',
    },
  },
  {
    id: 'mcp-write-safe',
    featured: false,
    title: 'mcp-write-safe',
    preview: previewMcpWriteSafe,
    summary: {
      es: 'Servidor MCP de gestión de tareas que sí escribe: borrar exige confirmación, nada se destruye sin pasar antes por una papelera, y cada cambio queda en un log de auditoría.',
      en: 'Task-manager MCP server that actually writes: deleting needs confirmation, nothing is destroyed without landing in a trash first, and every change is logged.',
    },
    description: {
      es: 'Hermano de docs-search-mcp, pero al revés: aquel es de solo lectura por limitación deliberada, este soporta escritura (crear, editar, borrar tareas) con las tres cosas que hacen segura una escritura: confirmación explícita antes de una acción destructiva, recuperación (papelera, no borrado) y un registro de auditoría de cada cambio.',
      en: "docs-search-mcp's sibling, but the other way round: that one is read-only by deliberate constraint, this one supports writes (create, edit, delete tasks) with the three things that make a write safe: explicit confirmation before anything destructive, recoverability (trash, not deletion), and an audit log of every change.",
    },
    highlights: {
      es: [
        'delete_task y purge_trash exigen confirm: true; sin ella devuelven qué harían y piden confirmación, sin tocar nada.',
        'purge_trash es la única operación irreversible del servidor, y solo funciona sobre algo que ya está en la papelera.',
        '21 tests, incluido un cliente MCP real conectado al servidor real por un transporte en memoria (protocolo completo, sin subproceso) — mismo enfoque de test que docs-search-mcp.',
      ],
      en: [
        'delete_task and purge_trash require confirm: true; without it they return what they would do and ask for confirmation, without touching anything.',
        'purge_trash is the only irreversible operation in the server, and only works on something already in the trash.',
        '21 tests, including a real MCP client connected to the real server over an in-memory transport (full protocol, no subprocess) — same testing approach as docs-search-mcp.',
      ],
    },
    tech: ['TypeScript', 'MCP', 'Node.js', 'zod'],
    links: {
      github: 'https://github.com/JuanMiguelAbellan/mcp-write-safe',
    },
  },
  {
    id: 'rag-template',
    featured: false,
    title: 'rag-template',
    preview: previewRagTemplate,
    summary: {
      es: 'Empaqueta la configuración que rag-eval midió como mejor (párrafos + BM25 + bge-m3, MRR 0.947) como un servicio RAG desplegable en un comando.',
      en: 'Packages the configuration rag-eval measured as the best (paragraphs + BM25 + bge-m3, 0.947 MRR) as a one-command deployable RAG service.',
    },
    description: {
      es: 'Servicio de preguntas y respuestas sobre una carpeta de documentos: una API HTTP mínima que corre la configuración que rag-eval midió como ganadora, en vez de la que suena razonable a primera vista. Sin claves de API, todo en local con Ollama.',
      en: 'Question-answering service over a folder of documents: a minimal HTTP API running the configuration rag-eval measured as the winner, instead of the one that sounds reasonable at first glance. No API keys, everything local with Ollama.',
    },
    highlights: {
      es: [
        'Una sola configuración, no un framework: rag-eval existe para comparar troceados y buscadores; este repo existe para servir el que ganó.',
        'Tokenizador y cargador de documentos reutilizados de docs-search-mcp (su lista de stopwords ES/EN encaja mejor aquí que la de rag-eval, solo en español).',
        'Si no recupera ningún pasaje, el modelo ni se llama: una respuesta sin contexto siempre es «no encontrado», nunca una alucinación.',
        '20 tests: troceado, BM25 + RRF, la lógica de abstención y la API HTTP completa, sin necesitar Ollama.',
      ],
      en: [
        'One configuration, not a framework: rag-eval exists to compare chunkers and retrievers; this repo exists to serve the one that won.',
        "Tokenizer and document loader reused from docs-search-mcp (its ES/EN stopword list fits here better than rag-eval's Spanish-only one).",
        "If retrieval returns no passages, the model is never even called: a no-context answer is always \"not found\", never a hallucination.",
        '20 tests: chunking, BM25 + RRF, the abstain logic and the full HTTP API, no Ollama needed.',
      ],
    },
    tech: ['TypeScript', 'Node.js', 'Ollama', 'RAG', 'BM25'],
    links: {
      github: 'https://github.com/JuanMiguelAbellan/rag-template',
    },
  },
]
