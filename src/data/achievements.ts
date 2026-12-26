import type { Achievement } from "@/types";

export const achievements: Achievement[] = [
  {
    id: "ach-sample-1",
    visible: true,
    isSample: true,
    type: "recognition",
    title: "[Sample] Employee Recognition",
    description: "SAMPLE: Describe the recognition and why you received it.",
    issuer: "Sample Company A",
    date: "2023-06",
  },
  {
    id: "ach-sample-2",
    visible: true,
    isSample: true,
    type: "milestone",
    title: "[Sample] Career Milestone",
    description: "SAMPLE: Describe the milestone.",
    issuer: null,
    date: "2022-01",
  },
];
