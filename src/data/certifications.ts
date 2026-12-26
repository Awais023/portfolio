import type { Certification } from "@/types";

export const certifications: Certification[] = [
  {
    id: "cert-sample-1",
    visible: true,
    isSample: true,
    kind: "certification",
    name: "[Sample] Professional Certification",
    provider: "Sample Provider",
    status: "completed",
    completedDate: "2024-03",
    credentialUrl: null,
    imageUrl: null,
  },
  {
    id: "cert-sample-2",
    visible: true,
    isSample: true,
    kind: "course",
    name: "[Sample] Currently Learning",
    provider: "Sample Platform",
    status: "in-progress",
    completedDate: null,
    credentialUrl: null,
    imageUrl: null,
  },
];
