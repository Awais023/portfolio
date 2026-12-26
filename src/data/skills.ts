import type { SkillCategory } from "@/types";

const s = (name: string) => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name,
  level: null,
});

export const skillCategories: SkillCategory[] = [
  {
    id: "cat-automation",
    name: "Test Automation",
    order: 1,
    visible: true,
    skills: [s("Selenium"), s("Playwright")],
  },
  {
    id: "cat-programming",
    name: "Programming",
    order: 2,
    visible: true,
    skills: [s("Java"), s("JavaScript"), s("C#")],
  },
  {
    id: "cat-api",
    name: "API Testing",
    order: 3,
    visible: true,
    skills: [s("Postman"), s("REST APIs")],
  },
  {
    id: "cat-cloud",
    name: "Cloud",
    order: 4,
    visible: true,
    skills: [s("AWS"), s("IAM"), s("S3"), s("EC2")],
  },
  {
    id: "cat-devops",
    name: "DevOps",
    order: 5,
    visible: true,
    skills: [s("Docker"), s("GitHub Actions"), s("CI/CD")],
  },
  {
    id: "cat-db",
    name: "Databases",
    order: 6,
    visible: true,
    skills: [s("SQL"), s("Database Testing")],
  },
  {
    id: "cat-tools",
    name: "Tools",
    order: 7,
    visible: true,
    skills: [s("Jira"), s("Azure DevOps"), s("Zephyr")],
  },
  {
    id: "cat-ai",
    name: "AI Tools",
    order: 8,
    visible: true,
    skills: [s("ChatGPT"), s("Claude"), s("GitHub Copilot"), s("Amazon Q")],
  },
];
