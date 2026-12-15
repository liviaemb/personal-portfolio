import { createTranslator, hasLocale } from "next-intl";
import { notFound } from "next/navigation";

const en = {
  about: "About",
  work: "Selected Work",
  experience: "Experience",
  contact: "Contact",
  language: "Language",
  skip: "Skip to content",
  top: "Back to top",
  role: "Senior QA Engineer",
  headline: "Background & expertise.",
  bio: "I’m Lívia Moura, a Senior QA Engineer based in Brazil, with over five years of experience in software quality, test automation and quality engineering.",
  approach:
    "With an academic background in Nursing, Systems Analysis and Development, and an MBA in Project Management, I bring a multidisciplinary perspective to technology, combining analytical thinking, technical expertise and a human-centered approach.",
  domains:
    "My experience spans financial services, healthcare, aviation and conversational AI, building quality strategies for complex digital products.",
  numbers: "Engineering in Numbers",
  years: "years of experience",
  industries: "industry domains",
  degrees: "academic qualifications",
  lead: "I lead the QA team and define the quality strategy. I automate API and UI tests, run performance and regression tests and set up checks in continuous integration pipelines.",
  mentor: "I also conduct technical interviews and mentor QA engineers.",
  analyst: "QA Analyst",
  bank: "I automated financial services API tests with Java and REST Assured, ran them in GitHub Actions and tested integrations between systems.",
  currentClient: "Current client",
  development: "Development Tools",
  hospital:
    "I tested healthcare and financial systems and automated tests using Microsoft Visual Studio.",
  bankSkills:
    "REST Assured, Java, GitHub Actions, Jira, Bruno, MongoDB, DBeaver, Mainframe",
  hospitalSkills:
    "Visual Studio, Test Automation, Functional Testing, Regression Testing, Healthcare Systems, Financial Systems",
  crmSkills:
    "Microsoft Power Virtual Agents, Conversational AI, CRM, Integration Testing",
  migrationSkills:
    "QA Leadership, API Testing, Postman, Layer7, Azure API Management",
  aviationSkills: "Selenium, C#, Playwright, TypeScript, Chatbot Testing",
  crm: "I worked on a conversational AI chatbot for WhatsApp and its CRM integration for operations in Latin America.",
  migration:
    "I led QA for an API management migration involving Layer7 and Azure API Management.",
  aviation:
    "I tested digital products and conversational AI, automating tests with Selenium in C# and Playwright in TypeScript.",
  automation: "Test Automation",
  programming: "Programming",
  api: "API Testing",
  database: "Databases and Tools",
  frameworks: "Testing Frameworks",
  cloud: "Cloud and Integration",
  ai: "AI-Assisted Engineering",
  education: "Education",
  mba: "MBA in Project Management",
  systems: "Degree in Systems Analysis and Development",
  nursing: "Bachelor’s Degree in Nursing",
  exchange: "High school international exchange — Canada",
  verify: "Verify credential",
  present: "Present",
  performance: "Performance",
  management: "Test Management",
  linkedin: "Find me on LinkedIn",
  focus: "Test Automation & Technology",
  cta: "View selected work",
  project: "Case study in preparation",
  stack: "Tech Stack",
  cert: "Certifications",
  figure: "Study in motion",
  change: "Change graphic",
};
const messages: Record<string, typeof en> = {
  en,
  "pt-BR": {
    about: "Sobre",
    work: "Projetos selecionados",
    experience: "Experiência",
    contact: "Contato",
    language: "Idioma",
    skip: "Ir para o conteúdo",
    top: "Voltar ao topo",
    role: "Engenheira de QA Sênior",
    headline: "Formação e experiência.",
    bio: "Sou Lívia Moura, engenheira de QA sênior no Brasil. Trabalho há mais de cinco anos com qualidade de software, automação de testes e engenharia da qualidade.",
    approach:
      "Minha formação em Enfermagem e em Análise e Desenvolvimento de Sistemas, junto ao MBA em Gestão de Projetos, me ajuda a combinar análise técnica e atenção às necessidades de quem usa o produto.",
    domains:
      "Desenvolvo estratégias de qualidade para produtos digitais complexos em serviços financeiros, saúde, aviação e IA conversacional.",
    numbers: "Engenharia em números",
    years: "anos de experiência",
    industries: "áreas de atuação",
    degrees: "formações acadêmicas",
    lead: "Lidero a equipe de QA e defino a estratégia de qualidade. Automatizo testes de API e de interface, executo testes de desempenho e regressão e configuro verificações na integração contínua.",
    mentor:
      "Também conduzo entrevistas técnicas e faço mentoria de profissionais de QA.",
    analyst: "Analista de QA",
    bank: "Automatizei testes de APIs financeiras com Java e REST Assured, executei os testes no GitHub Actions e validei integrações entre sistemas.",
    currentClient: "Cliente atual",
    development: "Ferramentas de desenvolvimento",
    hospital:
      "Testei sistemas de saúde e financeiros e automatizei testes com o Microsoft Visual Studio.",
    bankSkills:
      "REST Assured, Java, GitHub Actions, Jira, Bruno, MongoDB, DBeaver, Mainframe",
    hospitalSkills:
      "Visual Studio, Automação de testes, Testes funcionais, Testes de regressão, Sistemas de saúde, Sistemas financeiros",
    crmSkills:
      "Microsoft Power Virtual Agents, IA conversacional, CRM, Testes de integração",
    migrationSkills:
      "Liderança de QA, Testes de API, Postman, Layer7, Azure API Management",
    aviationSkills: "Selenium, C#, Playwright, TypeScript, Testes de chatbot",
    crm: "Trabalhei em um chatbot de IA conversacional para WhatsApp e na integração com o CRM para as operações na América Latina.",
    migration:
      "Liderei a equipe de QA na migração da gestão de APIs envolvendo Layer7 e Azure API Management.",
    aviation:
      "Testei produtos digitais e IA conversacional. Automatizei testes com Selenium em C# e Playwright em TypeScript.",
    automation: "Automação de testes",
    programming: "Programação",
    api: "Testes de API",
    database: "Bancos de dados e ferramentas",
    frameworks: "Frameworks de teste",
    cloud: "Nuvem e integração",
    ai: "Engenharia assistida por IA",
    education: "Formação",
    mba: "MBA em Gestão de Projetos",
    systems: "Graduação em Análise e Desenvolvimento de Sistemas",
    nursing: "Bacharelado em Enfermagem",
    exchange: "Intercâmbio no ensino médio — Canadá",
    verify: "Verificar credencial",
    present: "Atual",
    performance: "Desempenho",
    management: "Gestão de testes",
    linkedin: "Fale comigo no LinkedIn",
    focus: "Automação de Testes e Tecnologia",
    cta: "Ver projetos selecionados",
    project: "Estudo de caso em preparação",
    stack: "Tecnologias",
    cert: "Certificações",
    figure: "Estudo em movimento",
    change: "Alterar gráfico",
  },
  es: {
    about: "Sobre mí",
    work: "Proyectos destacados",
    experience: "Experiencia",
    contact: "Contacto",
    language: "Idioma",
    skip: "Ir al contenido",
    top: "Volver arriba",
    role: "Ingeniera sénior de QA",
    headline: "Formación y experiencia.",
    bio: "Soy Lívia Moura, ingeniera sénior de QA en Brasil. Llevo más de cinco años trabajando en calidad de software, automatización de pruebas e ingeniería de calidad.",
    approach:
      "Mi formación en Enfermería y en Análisis y Desarrollo de Sistemas, junto con un MBA en Gestión de Proyectos, me permite combinar el análisis técnico con la atención a las necesidades de las personas.",
    domains:
      "Diseño estrategias de calidad para productos digitales complejos en servicios financieros, salud, aviación e IA conversacional.",
    numbers: "Ingeniería en cifras",
    years: "años de experiencia",
    industries: "ámbitos de actividad",
    degrees: "títulos académicos",
    lead: "Lidero el equipo de QA y defino la estrategia de calidad. Automatizo pruebas de API e interfaz, realizo pruebas de rendimiento y regresión e incorporo las pruebas a la integración continua.",
    mentor:
      "También realizo entrevistas técnicas y acompaño a profesionales de QA como mentora.",
    analyst: "Analista de QA",
    bank: "Automaticé pruebas de API financieras con Java y REST Assured, las ejecuté en GitHub Actions y validé integraciones entre sistemas.",
    currentClient: "Cliente actual",
    development: "Herramientas de desarrollo",
    hospital:
      "Probé sistemas sanitarios y financieros y automaticé pruebas con Microsoft Visual Studio.",
    bankSkills:
      "REST Assured, Java, GitHub Actions, Jira, Bruno, MongoDB, DBeaver, Mainframe",
    hospitalSkills:
      "Visual Studio, Automatización de pruebas, Pruebas funcionales, Pruebas de regresión, Sistemas sanitarios, Sistemas financieros",
    crmSkills:
      "Microsoft Power Virtual Agents, IA conversacional, CRM, Pruebas de integración",
    migrationSkills:
      "Liderazgo de QA, Pruebas de API, Postman, Layer7, Azure API Management",
    aviationSkills: "Selenium, C#, Playwright, TypeScript, Pruebas de chatbot",
    crm: "Trabajé en un chatbot de IA conversacional para WhatsApp y en su integración con el CRM para las operaciones en América Latina.",
    migration:
      "Lideré el equipo de QA durante una migración de gestión de API con Layer7 y Azure API Management.",
    aviation:
      "Probé productos digitales e IA conversacional. Automaticé pruebas con Selenium en C# y Playwright en TypeScript.",
    automation: "Automatización de pruebas",
    programming: "Programación",
    api: "Pruebas de API",
    database: "Bases de datos y herramientas",
    frameworks: "Frameworks de pruebas",
    cloud: "Nube e integración",
    ai: "Ingeniería asistida por IA",
    education: "Formación",
    mba: "MBA en Gestión de Proyectos",
    systems: "Título en Análisis y Desarrollo de Sistemas",
    nursing: "Grado en Enfermería",
    exchange: "Intercambio escolar de secundaria — Canadá",
    verify: "Verificar credencial",
    present: "Actualidad",
    performance: "Rendimiento",
    management: "Gestión de pruebas",
    linkedin: "Contáctame en LinkedIn",
    focus: "Automatización de pruebas y tecnología",
    cta: "Ver proyectos destacados",
    project: "Caso de estudio en preparación",
    stack: "Tecnologías",
    cert: "Certificaciones",
    figure: "Estudio en movimiento",
    change: "Cambiar gráfico",
  },
  fr: {
    about: "À propos",
    work: "Projets choisis",
    experience: "Expérience",
    contact: "Contact",
    language: "Langue",
    skip: "Aller au contenu",
    top: "Retour en haut",
    role: "Ingénieure QA senior",
    headline: "Parcours et expertise.",
    bio: "Je suis Lívia Moura, ingénieure QA senior au Brésil. Depuis plus de cinq ans, je travaille dans la qualité logicielle, l’automatisation des tests et l’ingénierie qualité.",
    approach:
      "Mes études en soins infirmiers et en analyse et développement de systèmes, complétées par un MBA en gestion de projet, m’aident à associer rigueur technique et attention aux besoins des utilisateurs.",
    domains:
      "Je conçois des stratégies qualité pour des produits numériques complexes dans les services financiers, la santé, l’aviation et l’IA conversationnelle.",
    numbers: "L’ingénierie en chiffres",
    years: "ans d’expérience",
    industries: "domaines d’activité",
    degrees: "diplômes",
    lead: "Je pilote l’équipe QA et définis la stratégie qualité. J’automatise les tests d’API et d’interface, réalise des tests de performance et de régression et intègre les tests à la chaîne d’intégration continue.",
    mentor:
      "Je mène aussi des entretiens techniques et accompagne les ingénieurs QA dans leur progression.",
    analyst: "Analyste QA",
    bank: "J’ai automatisé les tests d’API financières avec Java et REST Assured, exécuté ces tests dans GitHub Actions et vérifié les intégrations entre systèmes.",
    currentClient: "Client actuel",
    development: "Outils de développement",
    hospital:
      "J’ai testé des systèmes de santé et des systèmes financiers et automatisé des tests avec Microsoft Visual Studio.",
    bankSkills:
      "REST Assured, Java, GitHub Actions, Jira, Bruno, MongoDB, DBeaver, Mainframe",
    hospitalSkills:
      "Visual Studio, Automatisation des tests, Tests fonctionnels, Tests de régression, Systèmes de santé, Systèmes financiers",
    crmSkills:
      "Microsoft Power Virtual Agents, IA conversationnelle, CRM, Tests d’intégration",
    migrationSkills:
      "Pilotage de la QA, Tests d’API, Postman, Layer7, Azure API Management",
    aviationSkills: "Selenium, C#, Playwright, TypeScript, Tests de chatbot",
    crm: "J’ai travaillé sur un agent conversationnel utilisant l’IA sur WhatsApp et sur son intégration au CRM pour les activités en Amérique latine.",
    migration:
      "J’ai piloté les tests lors d’une migration de la gestion des API impliquant Layer7 et Azure API Management.",
    aviation:
      "J’ai testé des produits numériques et des solutions d’IA conversationnelle. J’ai automatisé les tests avec Selenium en C# et Playwright en TypeScript.",
    automation: "Automatisation des tests",
    programming: "Programmation",
    api: "Tests d’API",
    database: "Bases de données et outils",
    frameworks: "Frameworks de test",
    cloud: "Cloud et intégration",
    ai: "Ingénierie assistée par IA",
    education: "Formation",
    mba: "MBA en gestion de projet",
    systems: "Diplôme en analyse et développement de systèmes",
    nursing: "Licence en sciences infirmières",
    exchange: "Échange scolaire au lycée — Canada",
    verify: "Vérifier le certificat",
    present: "Aujourd’hui",
    performance: "Performance",
    management: "Gestion des tests",
    linkedin: "Contactez-moi sur LinkedIn",
    focus: "Automatisation des tests et technologie",
    cta: "Voir les projets choisis",
    project: "Étude de cas en préparation",
    stack: "Technologies",
    cert: "Certifications",
    figure: "Étude en mouvement",
    change: "Changer de graphique",
  },
};
export const locales = Object.keys(messages);
export type Props = { params: Promise<{ locale: string }> };
export function translate(locale: string) {
  if (!hasLocale(locales, locale)) notFound();
  return createTranslator({ locale, messages: messages[locale] });
}
