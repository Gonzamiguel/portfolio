export type ProjectFilter = "data-ml" | "full-stack" | "end-to-end";

export const projectCategoryLabel: Record<ProjectFilter, string> = {
  "data-ml": "Data & ML",
  "full-stack": "Full Stack",
  "end-to-end": "End-to-End",
};

export type ProjectAuthorship = "own-product" | "client-work" | "case-study";

export const projectAuthorshipLabel: Record<ProjectAuthorship, string> = {
  "own-product": "Co-founder",
  "client-work": "Clientes",
  "case-study": "Caso de estudio",
};

export type ProjectTrack = "all" | "data" | "dev";

export const projectTracks: { id: ProjectTrack; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "data", label: "Data" },
  { id: "dev", label: "Desarrollo" },
];

export function projectMatchesTrack(
  filter: ProjectFilter,
  track: ProjectTrack,
): boolean {
  if (track === "all") return true;
  if (track === "data") return filter === "data-ml" || filter === "end-to-end";
  return filter === "full-stack" || filter === "end-to-end";
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  lede: string;
  body: string[];
  tags: string[];
  filter: ProjectFilter;
  authorship: ProjectAuthorship;
  authorshipNote: string;
  metric: string;
  metricContext: string;
  problem: string;
  solution: string;
  limitation: string;
  sqlPreview?: string;
  demoUrl?: string;
  githubUrl?: string;
  gallery?: ProjectShot[];
  collaborators?: ProjectCollaborator[];
}

export interface ProjectCollaborator {
  name: string;
  role: string;
  url: string;
}

export interface ProjectShot {
  src: string;
  alt: string;
  caption?: string;
}

export interface TechStack {
  group: string;
  items: string[];
}

export interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  stackGroup: string;
}

export interface ExperienceRole {
  title: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  status?: string;
  kind: "degree" | "course";
}

export interface SiteConfig {
  name: string;
  identityBadge: string;
  headline: string;
  subheadline: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  calendarUrl: string;
  cvUrl: string;
  availability: string;
  availabilityActive: boolean;
}

export const siteConfig: SiteConfig = {
  name: "Gonzalo Miguel",
  identityBadge: "Software & Data Science",
  headline:
    "Construyo productos digitales escalables y modelos analíticos listos para producción.",
  subheadline:
    "Combino ingeniería de software full stack —Next.js, TypeScript, APIs y bases de datos— con modelado predictivo y extracción de valor con datos: Python, SQL avanzado y Scikit-learn. El mismo criterio sirve para entrenar un modelo y para dejarlo operando dentro de un producto.",
  githubUrl: "https://github.com/Gonzamiguel",
  linkedinUrl: "https://www.linkedin.com/in/gonzalo-miguel-615236211/",
  email: "gonzalomiguel.dev@gmail.com",
  calendarUrl:
    "mailto:gonzalomiguel.dev@gmail.com?subject=Agendar%20llamada%20%E2%80%94%20Gonzalo%20Miguel",
  cvUrl: "/cv",
  availability:
    "Disponible para proyectos de software y roles en Data Science",
  availabilityActive: true,
};

export const aboutCopy = {
  first:
    "Soy estudiante avanzado de Licenciatura en Ciencia de Datos y construyo software real para clientes y empresas. No trato el modelo y la interfaz como disciplinas separadas: un análisis que no se puede operar no sirve, y un producto sin criterio de datos escala el problema.",
  second:
    "Trabajo de punta a punta: desde el diagnóstico del problema y el ordenamiento de los datos, hasta el desarrollo de la plataforma final. Me enfoco en crear software claro, robusto y fácil de implementar, asegurando siempre que cada entrega sea confiable y resuelva la necesidad concreta.",
};

export const experience: ExperienceRole[] = [
  {
    title: "Analista de operaciones y datos",
    company: "Logística & Gastronomía",
    location: "San Juan, Argentina",
    period: "Jun. 2024 – actualidad",
    summary:
      "Auditoría de inventario, costos y consumo. Nexo con el sistema de comensales. Dashboards (Power BI / Looker Studio) y automatizaciones (Apps Script / n8n) para el equipo directivo.",
    highlights: [
      "Auditoría de inventario en campamentos y depósitos: stock físico vs. datos logísticos.",
      "Análisis de movimientos de stock para costos, precios y planificación financiera.",
      "Nexo técnico con el software de comensales: captura de datos para consumo y cobro.",
      "Dashboards de KPIs en Power BI / Looker Studio para dirección.",
      "Automatizaciones en Google Apps Script / n8n sobre planillas: menos carga manual.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    title: "Licenciatura en Ciencia de Datos",
    institution: "Universidad Siglo 21",
    status: "Estudiante avanzado",
    kind: "degree",
  },
  {
    title: "Principios de Inteligencia Artificial",
    institution: "Digital House",
    kind: "course",
  },
  {
    title: "Data Analytics",
    institution: "Coderhouse",
    kind: "course",
  },
  {
    title: "Desarrollo Full Stack",
    institution: "Coderhouse",
    kind: "course",
  },
];

export const workflowSteps: WorkflowStep[] = [
  {
    id: "modelado",
    title: "Modelado y Análisis",
    description:
      "Extracción con SQL riguroso, limpieza de datos y modelado predictivo enfocado en métricas de negocio reales —reducción de costos, detección de riesgos o quiebre de stock— en lugar de métricas teóricas aisladas.",
    stackGroup: "Data & ML",
  },
  {
    id: "ingenieria",
    title: "Ingeniería y Backend",
    description:
      "Diseño de bases de datos relacionales, APIs seguras y pipelines automatizados. El análisis deja de ser un script local y se convierte en un servicio estable, ordenado y listo para producción.",
    stackGroup: "Bases de Datos & Cloud",
  },
  {
    id: "producto",
    title: "Producto e Interfaz",
    description:
      "Plataformas web modernas, dashboards interactivos y despliegues confiables. Traduzco los resultados analíticos a una interfaz clara, intuitiva y funcional para que cualquier persona del equipo tome decisiones ágiles sin fricción.",
    stackGroup: "Desarrollo & Web",
  },
];

export const techStacks: TechStack[] = [
  {
    group: "Data & ML",
    items: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "SQL avanzado",
      "Streamlit",
      "Power BI",
      "Looker Studio",
    ],
  },
  {
    group: "Desarrollo & Web",
    items: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS"],
  },
  {
    group: "Bases de Datos & Cloud",
    items: ["PostgreSQL", "Supabase", "Firebase", "Git", "n8n", "Apps Script"],
  },
];

export const projects: Project[] = [
  {
    id: "scoring-mora-temprana",
    title: "Scoring de mora temprana",
    summary: "Priorizar cartera a 30 días, no después del default.",
    lede: "El score legacy llegaba tarde. Tesorería veía el riesgo cuando la cuenta ya estaba en mora dura, y el costo de no cobro superaba el de un falso positivo.",
    body: [
      "El trabajo no fue cambiar un algoritmo por otro más nuevo. Fue redefinir el momento de la decisión: detectar el roll a 30 DPD con una lista que operaciones pudiera ejecutar esa misma semana.",
      "Construí el dataset sobre snapshots mensuales, no sobre un dump estático. Las window functions y los CTEs dejaron el roll-rate explícito. El modelo —HistGradientBoosting— se calibró contra un costo de negocio, no contra accuracy de notebook.",
      "El entregable fue una ranking list + umbral documentado. El disclaimer forma parte del producto: sin reentrenamiento trimestral, el recall se come la estacionalidad.",
    ],
    tags: ["#MachineLearning", "#SQL", "#ScikitLearn", "#CreditRisk"],
    filter: "data-ml",
    authorship: "case-study",
    authorshipNote:
      "Trabajo independiente. Lo entregué para un cliente; no es un producto que yo comercialice.",
    metric: "+18% recall",
    metricContext: "en clientes en riesgo a 30 DPD vs. el score legacy",
    problem:
      "El modelo vigente perdía casos de alto riesgo. Tesorería no tenía una lista priorizada y el costo de no cobro superaba el de los falsos positivos.",
    solution:
      "SQL avanzado con CTEs y window functions sobre snapshots mensuales, features de roll-rate y HistGradientBoosting en Scikit-learn, con umbral calibrado por costo de negocio.",
    limitation:
      "Validado para carteras con estacionalidad relativamente fija. Requiere reentrenamiento trimestral y no cubre productos revolving sin 6+ meses de historia.",
    sqlPreview: `WITH snapshots AS (
  SELECT client_id, snapshot_date, days_past_due,
         LAG(days_past_due) OVER (
           PARTITION BY client_id
           ORDER BY snapshot_date
         ) AS prev_dpd
  FROM credit_monthly_snapshot
)
SELECT client_id, snapshot_date
FROM snapshots
WHERE days_past_due >= 30
  AND COALESCE(prev_dpd, 0) < 30;`,
    demoUrl: "https://share.streamlit.io/gonzalomiguel/scoring-mora",
    githubUrl: "https://github.com/Gonzamiguel/scoring-mora-temprana",
  },
  {
    id: "forecast-demanda",
    title: "Pronóstico de demanda retail",
    summary: "Comprar menos a ciegas: menos quiebre, sin inflar stock.",
    lede: "El área de compras operaba en reacción. Los SKUs A se rompían. Los lentos inmovilizaban capital. Cada stockout era una venta que no volvía.",
    body: [
      "El pronóstico solo sirve si entra en la rutina de quien pide mercadería. Por eso el output no fue un notebook: fue una serie por SKU-tienda-semana que el dashboard de compras ya sabía leer.",
      "El SQL armó la grilla temporal. Encima, un baseline estacional y un boosting con features de calendario y promociones. El backtesting fue rolling de 12 semanas, no un split aleatorio que filtra el futuro.",
      "La métrica que importaba era quiebre en clase A, no el MAE promedio. Los SKUs jóvenes y los cambios de surtido quedaron fuera de alcance, por escrito.",
    ],
    tags: ["#Forecasting", "#SQL", "#Python", "#Retail"],
    filter: "data-ml",
    authorship: "case-study",
    authorshipNote:
      "Trabajo independiente. Lo entregué para un cliente; no es un producto que yo comercialice.",
    metric: "-27% stockouts",
    metricContext: "en SKUs clase A, sin inflar cobertura de inventario",
    problem:
      "Compras reactivas: quiebres en productos A y capital inmovilizado en categorías lentas. Cada stockout era venta perdida.",
    solution:
      "Agregaciones SQL por SKU-tienda-semana, features de calendario y promociones, baseline estacional + gradient boosting y backtesting rolling de 12 semanas exportado a dashboard de compras.",
    limitation:
      "La performance se degrada en SKUs con menos de 12 meses de historia o con quiebres estructurales de surtido. No modela transferencias entre sucursales.",
    sqlPreview: `WITH weekly AS (
  SELECT store_id, sku_id,
         DATE_TRUNC('week', sale_date) AS week,
         SUM(units) AS units
  FROM sales
  GROUP BY 1, 2, 3
)
SELECT *
FROM weekly
WHERE week >= CURRENT_DATE - INTERVAL '18 months';`,
    demoUrl: "https://lookerstudio.google.com/reporting/forecast-demanda",
    githubUrl: "https://github.com/Gonzamiguel/forecast-demanda-retail",
  },
  {
    id: "retencion-b2b",
    title: "Plataforma de retención B2B",
    summary: "El modelo marca el riesgo. La web le dice a CS qué hacer.",
    lede: "Customer Success intervenía cuando la cuenta ya no respondía. El modelo solo no alcanzaba: hacía falta un lugar donde el riesgo, el porqué y el playbook convivieran.",
    body: [
      "Esta es la pieza end-to-end del portfolio. El label de churn salió de cohortes SQL. El ranking, de un XGBoost con umbral por valor de contrato. SHAP tradujo el score a drivers que una persona de CS puede leer.",
      "La interfaz es Next.js: una cola de cuentas, el motivo principal de riesgo y una acción a 45 días. Sin esa capa, el modelo hubiera sido un CSV más en un Drive.",
      "No generaliza a enterprise con ciclo anual. El label cambia si la ventana de inactividad es 14 o 30 días. Eso está escrito en la ficha, no escondido en un footnote.",
    ],
    tags: ["#MachineLearning", "#Nextjs", "#SQL", "#XGBoost"],
    filter: "end-to-end",
    authorship: "case-study",
    authorshipNote:
      "Trabajo independiente. Lo entregué para un cliente; no es un producto que yo comercialice.",
    metric: "+22% retención",
    metricContext: "en el segmento marcado como alto riesgo",
    problem:
      "Las cancelaciones se veían cuando el cliente ya no respondía. Customer Success actuaba sin prioridad y el CAC de cuentas mid-market no se recuperaba.",
    solution:
      "Cohortes y features de uso en SQL, XGBoost con umbral por valor de contrato, y una webapp en Next.js donde CS ve riesgo, drivers (SHAP) y un playbook a 45 días.",
    limitation:
      "No generaliza a planes enterprise con contratos anuales. El label de churn es sensible a la ventana de inactividad (14 vs. 30 días).",
    sqlPreview: `WITH usage AS (
  SELECT account_id,
         COUNT(*) FILTER (WHERE event_date >= CURRENT_DATE - 30)
           AS events_30d,
         MAX(event_date) AS last_seen
  FROM product_events
  GROUP BY 1
)
SELECT a.account_id, a.mrr, u.events_30d
FROM accounts a
JOIN usage u USING (account_id)
WHERE a.status = 'active';`,
    demoUrl: "https://retencion.example.com",
    githubUrl: "https://github.com/Gonzamiguel/churn-b2b-retention",
  },
  {
    id: "calingasta",
    title: "Municipalidad de Calingasta",
    summary: "Trámites, turismo y gestión municipal en un solo canal público.",
    lede: "Calingasta necesitaba dejar de fragmentar la atención entre ventanilla, papeles y canales sueltos. El municipio pedía una plataforma que sirviera a vecinos y a la gestión interna, sin filas para consultar lo básico.",
    body: [
      "El sitio en producción —calingasta.gob.ar— concentra trámites digitales (expedientes, deudas, pagos y obligaciones, pagos a proveedores), noticias, eventos, turismo y un canal de contacto. La promesa es operativa: menos ida y vuelta para resolver una gestión cotidiana.",
      "No es un portal institucional de folleto. Está pensado para que un vecino consulte deuda o un expediente y para que la municipalidad publique actualidad, cultura y oferta turística de la cordillera en el mismo lugar.",
      "El alcance es una comuna. No reemplaza el expediente de papel en todos los trámites ni un ERP provincial. Lo que sí está en producción es el frente ciudadano y la capa de autogestión que el municipio ya usa.",
    ],
    tags: ["#GobiernoDigital", "#Nextjs", "#TypeScript"],
    filter: "full-stack",
    authorship: "client-work",
    authorshipNote:
      "Trabajo independiente para la Municipalidad de Calingasta. Encargo de un cliente; no es un producto propio.",
    metric: "Online",
    metricContext: "trámites, turismo y gestión ciudadana en calingasta.gob.ar",
    problem:
      "Consultas y gestiones repartidas entre ventanilla, papeles y canales sueltos. El vecino no tenía un solo lugar para expedientes, deudas, pagos y la vida pública del departamento.",
    solution:
      "Plataforma web municipal en producción: trámites digitales, noticias, eventos, turismo y contacto. Un frente único para vecinos y para comunicar la gestión, con foco en eficiencia y transparencia.",
    limitation:
      "Cubre el canal público de un municipio. No es el back-office completo ni digitaliza el 100% de los trámites que siguen pidiendo presencia en mesa de entradas.",
    demoUrl: "https://www.calingasta.gob.ar/",
    gallery: [
      {
        src: "/projects/calingasta/hero.png",
        alt: "Hero de calingasta.gob.ar",
        caption: "Portada — Municipalidad de Calingasta",
      },
    ],
  },
  {
    id: "lumino-campus",
    title: "Lumino Campus",
    summary: "Campus virtual para colegios: un solo lugar, un rol por persona.",
    lede: "Los colegios partían la operación entre WhatsApp, planillas y un aula virtual distinta por rol. Lumino nació para devolverle el tiempo a quienes educan: asistencia, notas, materiales y comunicados en un campus.",
    body: [
      "El producto en producción —luminocampus.com— es el campus del colegio: web y celular. Docentes, familias, alumnos y dirección entran por la misma puerta, cada uno a lo suyo. Los datos de cada institución no se mezclan.",
      "El día a día cubre asistencia, calificaciones, materiales y entregas, comunicados y citaciones. No es un Classroom genérico: es el sistema del colegio, con el rol de cada persona y un panel que la dirección puede operar.",
      "No hay un sandbox público con datos de alumnos. La entrada comercial es una demo de 20 minutos. El alcance es el campus académico y de comunicación; no reemplaza el ERP contable ni la nómina.",
    ],
    tags: ["#EdTech", "#Nextjs", "#TypeScript", "#SaaS"],
    filter: "full-stack",
    authorship: "own-product",
    authorshipNote:
      "Producto propio. Soy el dueño: lo diseñé, lo desarrollé a pulmón y lo vendo como campus para colegios.",
    metric: "Online",
    metricContext: "campus multi-colegio en luminocampus.com",
    problem:
      "Comunicación institucional en WhatsApp, calificaciones y asistencia en canales sueltos, y un sistema distinto por rol. El colegio no tenía un campus único.",
    solution:
      "SaaS de campus virtual: asistencia, boletín, materiales, comunicados y citaciones, con roles separados y datos aislados por institución. Web, móvil y una landing para captar colegios.",
    limitation:
      "No ofrece un entorno de prueba público con datos reales de alumnos. No cubre facturación ni liquidación de haberes del colegio.",
    demoUrl: "https://www.luminocampus.com/",
    gallery: [
      {
        src: "/projects/lumino-campus/hero.png",
        alt: "Hero de luminocampus.com",
        caption: "Portada — Lumino Campus",
      },
    ],
  },
  {
    id: "orvium-studio",
    title: "Orvium Studio",
    summary: "Estudio de desarrollo web: sitios que venden, en semanas.",
    lede: "Orvium es el estudio que armamos para salir al mercado: landings, e-commerce y apps a medida con Next.js, demos semanales y propuesta en 24 horas. No es un encargo: es la empresa.",
    body: [
      "orviumstudio.com es la cara comercial del estudio. Vendemos sitios que convierten —no WordPress genérico— con plazos de 2 a 8 semanas, stack Next.js / React y base en Buenos Aires.",
      "El estudio lo formamos tres. Yo, Tomás Zalazar y Patrick Ordoñez. Cada uno trae un oficio; el producto del estudio es el mismo: alcance escrito, diseño visible y demos clickeables.",
      "No es una factory de 40 personas ni un marketplace de freelancers. Es un equipo chico que cotiza, construye y lanza. Calingasta, por ejemplo, es un trabajo que se entregó como encargo; Orvium es el vehículo.",
    ],
    tags: ["#Nextjs", "#TypeScript", "#Agencia"],
    filter: "full-stack",
    authorship: "own-product",
    authorshipNote:
      "Producto y empresa propios. Lo fundamos a pulmón con dos colegas; no es un trabajo para un cliente.",
    metric: "Online",
    metricContext: "estudio comercial en orviumstudio.com",
    problem:
      "Pymes y marcas que necesitan una web que convierta, con plazos y precio claros, sin una agencia inflada ni un freelancer suelto.",
    solution:
      "Estudio de tres: landings, e-commerce y apps a medida. Propuesta en 24 h, Figma antes de codear, sprints con demos semanales y launch medible.",
    limitation:
      "Equipo chico. No tomamos implementaciones WordPress genéricas ni proyectos sin alcance escrito.",
    demoUrl: "https://www.orviumstudio.com/",
    gallery: [
      {
        src: "/projects/orvium-studio/hero.png",
        alt: "Hero de orviumstudio.com",
        caption: "Portada — Orvium Studio",
      },
    ],
    collaborators: [
      {
        name: "Tomás Zalazar",
        role: "Socio · Full Stack",
        url: "https://www.tomaszalazar.com/",
      },
      {
        name: "Patrick Ordoñez",
        role: "Socio · Front End",
        url: "https://www.patrickyoeldevs.com/",
      },
    ],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function projectPath(id: string): string {
  return `/proyectos/${id}`;
}

export const navLinks = [
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#metodologia", label: "Metodología" },
  { href: "/#sobre-mi", label: "Sobre mí" },
  { href: "/#contacto", label: "Contacto" },
] as const;
