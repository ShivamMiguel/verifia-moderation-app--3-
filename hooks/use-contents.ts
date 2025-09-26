"use client"

import { useState, useEffect } from "react"
import type { Content } from "@/types"
import { mockContents } from "@/lib/mock-data"

export function useContents() {
  const [contents, setContents] = useState<Content[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Simulate API call
    const fetchContents = async () => {
      try {
        setLoading(true)
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1000))
        setContents(mockContents)
      } catch (err) {
        setError("Erro ao carregar conteúdos")
      } finally {
        setLoading(false)
      }
    }

    fetchContents()
  }, [])

  const updateContentStatus = async (id: string, status: "approved" | "rejected" | "review") => {
    try {
      setContents((prev) =>
        prev.map((content) =>
          content.id === id ? { ...content, status, updatedAt: new Date().toISOString() } : content,
        ),
      )
    } catch (err) {
      setError("Erro ao atualizar status")
    }
  }

  const reviewContents = contents.filter((content) => content.status === "review")

  return {
    contents,
    reviewContents,
    loading,
    error,
    updateContentStatus,
  }
}
