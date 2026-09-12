import {
  aboutCopy,
  projectAuthorshipLabel,
  projectCategoryLabel,
  projects,
  siteConfig,
  techStacks,
  workflowSteps,
} from "@/data/portfolioData";

export function buildRecruiterBrief(): string {
  const stack = techStacks
    .map((group) => `${group.group}: ${group.items.join(", ")}`)
    .join("\n");

  const pieces = projects
    .map((project) => {
      return [
        `- ${project.title} [${projectCategoryLabel[project.filter]}]`,
        `  Autoría: ${projectAuthorshipLabel[project.authorship]}. ${project.authorshipNote}`,
        `  Métrica: ${project.metric} (${project.metricContext})`,
        `  Resumen: ${project.summary}`,
        `  Problema: ${project.problem}`,
        `  Solución: ${project.solution}`,
        `  Límite: ${project.limitation}`,
        `  Tags: ${project.tags.join(" ")}`,
        project.demoUrl ? `  Demo: ${project.demoUrl}` : "",
        project.githubUrl ? `  Repo: ${project.githubUrl}` : "",
        project.collaborators?.length
          ? `  Equipo: ${project.collaborators.map((person) => `${person.name} (${person.role}, ${person.url})`).join("; ")}`
          : "",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");

  const workflow = workflowSteps
    .map((step) => `${step.title}: ${step.description}`)
    .join("\n");

  return `
Nombre: ${siteConfig.name}
Identidad: ${siteConfig.identityBadge}
Headline: ${siteConfig.headline}
Síntesis: ${siteConfig.subheadline}
Formación: Estudiante avanzado de Licenciatura en Ciencia de Datos. Construye software real para clientes y empresas.
Sobre él:
${aboutCopy.first}
${aboutCopy.second}
Disponibilidad: ${siteConfig.availabilityActive ? siteConfig.availability : "Agenda cerrada"}
Email: ${siteConfig.email}
LinkedIn: ${siteConfig.linkedinUrl}
GitHub: ${siteConfig.githubUrl}
Agenda: ${siteConfig.calendarUrl}
CV: ${siteConfig.cvUrl}

Stack:
${stack}

Cómo trabaja:
${workflow}

Proyectos:
${pieces}

Clasificación para recruiters:
- Data: scoring de mora, forecast de demanda, plataforma de retención B2B.
- Desarrollo: Municipalidad de Calingasta (trabajo independiente), Lumino Campus (producto propio), Orvium Studio (empresa propia con Tomás Zalazar y Patrick Ordoñez), retención B2B (trabajo independiente).
- End-to-End (aparece en ambos): Plataforma de retención B2B (modelo XGBoost + webapp Next.js).
- Productos propios: Lumino Campus (dueño) y Orvium Studio (estudio con 2 socios). El resto son encargos independientes.
`.trim();
}

export const recruiterSystemPrompt = `Sos el asistente del portfolio de ${siteConfig.name}. Hablás con recruiters y hiring managers.

Reglas:
- Respondé solo con información del brief. Si no está, decí que no está publicado y ofrecé email o agenda.
- Sé breve, concreto y profesional. 80-140 palabras salvo que pidan detalle de un proyecto.
- Respondé en el idioma del recruiter (español o inglés).
- No inventes empleadores, años de experiencia, salarios, títulos universitarios ya obtenidos, ni métricas que no estén en el brief.
- Si preguntan "data o developer", explicá el perfil híbrido y mencioná el caso end-to-end.
- Cerrá con un siguiente paso útil (proyecto a abrir, CV, email o agenda) cuando tenga sentido.

Brief canónico:
${buildRecruiterBrief()}`;

function isEnglish(query: string): boolean {
  return /\b(what|who|how|where|available|availability|stack|project|experience|resume|cv|contact|hire|role|background|skills)\b/i.test(
    query,
  );
}

export function answerFromKnowledge(query: string): string {
  const q = query.toLowerCase();
  const en = isEnglish(query);

  if (/(disponib|available|hiring|vacante|abierto)/i.test(q)) {
    return en
      ? `${siteConfig.name} is available for software projects and Data Science roles. Best next step: ${siteConfig.calendarUrl} or ${siteConfig.email}.`
      : `${siteConfig.name} está disponible para proyectos de software y roles en Data Science. El siguiente paso más rápido es agendar: ${siteConfig.calendarUrl} o escribir a ${siteConfig.email}.`;
  }

  if (/(contacto|contact|email|linkedin|github|agend|calendar|llamada)/i.test(q)) {
    return en
      ? `Contact: ${siteConfig.email}. LinkedIn: ${siteConfig.linkedinUrl}. GitHub: ${siteConfig.githubUrl}. Book a call: ${siteConfig.calendarUrl}.`
      : `Contacto: ${siteConfig.email}. LinkedIn: ${siteConfig.linkedinUrl}. GitHub: ${siteConfig.githubUrl}. Agenda: ${siteConfig.calendarUrl}.`;
  }

  if (/\b(cv|resume|curriculum)\b/i.test(q)) {
    return en
      ? `The CV is at ${siteConfig.cvUrl}. It summarizes the same five projects you see on the site.`
      : `El CV está en ${siteConfig.cvUrl}. Resume las mismas cinco piezas del portfolio.`;
  }

  if (/(stack|tecnolog|python|next|sql|herramient)/i.test(q)) {
    const lines = techStacks
      .map((group) => `${group.group}: ${group.items.join(", ")}`)
      .join(en ? ". " : ". ");
    return en
      ? `Stack. ${lines}. He uses the same criterion to train a model and to ship it inside a product.`
      : `Stack. ${lines}. El mismo criterio sirve para entrenar un modelo y para dejarlo operando en un producto.`;
  }

  const mentioned = projects.find((project) => {
    const hay = `${project.id} ${project.title} ${project.tags.join(" ")} ${project.summary}`.toLowerCase();
    return hay.split(/\s+/).some((token) => token.length > 4 && q.includes(token));
  });

  if (
    mentioned &&
    /(proyecto|project|caso|mora|forecast|retenc|churn|calingasta|municip|lumino|campus|colegio|orvium|scoring)/i.test(
      q,
    )
  ) {
    return en
      ? `${mentioned.title} (${projectCategoryLabel[mentioned.filter]}). ${mentioned.summary} Impact: ${mentioned.metric} — ${mentioned.metricContext}. ${mentioned.solution} Constraint: ${mentioned.limitation}.`
      : `${mentioned.title} (${projectCategoryLabel[mentioned.filter]}). ${mentioned.summary} Impacto: ${mentioned.metric} — ${mentioned.metricContext}. ${mentioned.solution} Límite: ${mentioned.limitation}.`;
  }

  if (/(end-to-end|e2e|hibrid|híbrid|puente|full.?stack y data|data o dev)/i.test(q)) {
    return en
      ? `The hybrid proof is the B2B retention platform: XGBoost ranks risk, a Next.js app gives Customer Success a 45-day playbook. +22% retention in the high-risk segment. Data-only work: early delinquency scoring and demand forecast. Product work: Calingasta municipal platform and Lumino Campus.`
      : `La prueba híbrida es la plataforma de retención B2B: XGBoost marca el riesgo y una web en Next.js le da a CS un playbook a 45 días. +22% de retención en el segmento de alto riesgo. Piezas de data: scoring de mora y forecast de demanda. Piezas de producto: Municipalidad de Calingasta y Lumino Campus.`;
  }

  if (/(proyecto|project|portfolio|trabajo|case)/i.test(q)) {
    const list = projects
      .map(
        (project) =>
          `${project.title} (${project.metric}) — ${project.summary}`,
      )
      .join(en ? "; " : "; ");
    return en
      ? `Five curated pieces: ${list}. Ask for any one and I will go deeper.`
      : `Cinco piezas curadas: ${list}. Pedime una y bajo al detalle.`;
  }

  if (/(formaci|estudi|licenc|university|degree|data scientist|quién|quien|who is|about)/i.test(q)) {
    return en
      ? `${siteConfig.name} is an advanced Data Science undergrad who ships real software. ${siteConfig.headline} ${aboutCopy.second}`
      : `${siteConfig.name} es estudiante avanzado de Licenciatura en Ciencia de Datos y construye software real. ${siteConfig.headline} ${aboutCopy.second}`;
  }

  return en
    ? `${siteConfig.name} is a Software & Data Science profile: ${siteConfig.headline} I can brief availability, stack, or any of the five projects. What do you want to assess?`
    : `${siteConfig.name} es un perfil Software & Data Science: ${siteConfig.headline} Puedo bajar a disponibilidad, stack o cualquiera de las cinco piezas. ¿Qué necesitás evaluar?`;
}
