import type { Content } from "@/types"

export const mockContents: Content[] = [
  {
    id: "1",
    type: "text",
    status: "review",
    score: 0.85,
    data: "Este é um texto de exemplo para moderação.",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    type: "image",
    status: "approved",
    score: 0.92,
    data: "/placeholder-uvx68.png",
    createdAt: "2024-01-15T09:15:00Z",
    updatedAt: "2024-01-15T11:20:00Z",
  },
  {
    id: "3",
    type: "text",
    status: "rejected",
    score: 0.23,
    data: "Conteúdo inadequado que foi rejeitado.",
    createdAt: "2024-01-15T08:45:00Z",
    updatedAt: "2024-01-15T12:10:00Z",
  },
  {
    id: "4",
    type: "image",
    status: "review",
    score: 0.67,
    data: "/placeholder-5n12t.png",
    createdAt: "2024-01-15T14:20:00Z",
    updatedAt: "2024-01-15T14:20:00Z",
  },
  {
    id: "5",
    type: "text",
    status: "approved",
    score: 0.94,
    data: "Texto aprovado com alta pontuação de qualidade.",
    createdAt: "2024-01-15T13:30:00Z",
    updatedAt: "2024-01-15T15:45:00Z",
  },
]
