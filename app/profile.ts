export const projects = [
  ["Bradesco", "2024-12", "2026-03", "bank"],
  ["Hospital Albert Einstein", "2024-06", "2024-11", "hospital"],
  ["CNH Industrial", "2024-04", "2024-06", "crm"],
  ["UnitedHealth Group / Amil", "2023-12", "2024-04", "migration"],
  ["Azul Airlines", "2022-04", "2023-11", "aviation"],
] as const;
export const roles = [
  {
    company: "Capgemini Engineering",
    role: "role",
    start: "2026-03",
    end: null,
    tools: "REST Assured, Playwright, JMeter, Jira, Xray, GitHub Actions",
  },
  {
    company: "Avanade",
    role: "analyst",
    start: "2022-04",
    end: "2026-03",
    projects,
  },
] as const;
export const stack = [
  ["automation", "Playwright, REST Assured, Selenium"],
  ["programming", "TypeScript, Java, C#, SQL"],
  ["api", "Postman, Bruno, Insomnia"],
  ["performance", "JMeter"],
  ["ci", "GitHub Actions, Azure DevOps"],
  ["management", "Azure DevOps, Jira, Xray, ClickUp"],
  ["database", "MongoDB, DBeaver"],
  ["frameworks", "Cucumber, JUnit, xUnit"],
  ["cloud", "Microsoft Azure, Azure API Management, Layer7"],
  ["development", "Visual Studio, Visual Studio Code, IntelliJ IDEA"],
  ["ai", "GitHub Copilot, Microsoft Copilot, Claude, ChatGPT"],
] as const;
export const education = ["mba", "systems", "nursing", "exchange"] as const;
export const personalMetrics = [
  ["5+", "years"],
  ["4", "industries"],
  ["3", "degrees"],
] as const;
export type Certificate = {
  name: string;
  issuer: string;
  month: string;
  badge?: string;
  verificationUrl?: string;
};
export const certificates: Certificate[] = [
  { name: "GitHub Copilot", issuer: "Microsoft", month: "2026-07" },
  {
    name: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    month: "2025-11",
  },
  {
    name: "Certified Tester Foundation Level (CTFL v4)",
    issuer: "ISTQB®",
    month: "2025-09",
  },
  {
    name: "Microsoft Certified: Power Platform Fundamentals (PL-900)",
    issuer: "Microsoft",
    month: "2023-02",
  },
  {
    name: "Microsoft Certified: Azure Data Fundamentals (DP-900)",
    issuer: "Microsoft",
    month: "2022-02",
  },
  {
    name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    month: "2022-01",
  },
];
