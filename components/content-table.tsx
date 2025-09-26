"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { MoreHorizontal, Eye, Check, X } from "lucide-react"
import type { Content } from "@/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"

interface ContentTableProps {
  contents: Content[]
  onStatusUpdate: (id: string, status: "approved" | "rejected" | "review") => void
}

export function ContentTable({ contents, onStatusUpdate }: ContentTableProps) {
  const { toast } = useToast()
  const [loadingId, setLoadingId] = useState<string | null>(null)

  const handleStatusUpdate = async (id: string, status: "approved" | "rejected" | "review") => {
    setLoadingId(id)
    try {
      await onStatusUpdate(id, status)
      toast({
        title: "Status atualizado",
        description: `Conteúdo ${status === "approved" ? "aprovado" : status === "rejected" ? "rejeitado" : "marcado para revisão"}`,
      })
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o status",
        variant: "destructive",
      })
    } finally {
      setLoadingId(null)
    }
  }

  const getStatusBadge = (status: Content["status"]) => {
    const variants = {
      approved: "approved",
      rejected: "rejected",
      review: "review",
    } as const

    const labels = {
      approved: "Aprovado",
      rejected: "Rejeitado",
      review: "Em Revisão",
    }

    return <Badge variant={variants[status]}>{labels[status]}</Badge>
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="rounded-md border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Score</TableHead>
            <TableHead>Criado em</TableHead>
            <TableHead>Atualizado em</TableHead>
            <TableHead className="w-[100px]">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {contents.map((content, index) => (
            <motion.tr
              key={content.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <TableCell className="font-mono text-xs">{content.id}</TableCell>
              <TableCell>
                <Badge variant="outline">{content.type === "image" ? "Imagem" : "Texto"}</Badge>
              </TableCell>
              <TableCell>{getStatusBadge(content.status)}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="w-16 bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        content.score >= 0.8 ? "bg-green-500" : content.score >= 0.5 ? "bg-yellow-500" : "bg-red-500"
                      }`}
                      style={{ width: `${content.score * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground">{Math.round(content.score * 100)}%</span>
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{formatDate(content.createdAt)}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{formatDate(content.updatedAt)}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" disabled={loadingId === content.id}>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => handleStatusUpdate(content.id, "approved")}
                      className="text-green-600"
                    >
                      <Check className="mr-2 h-4 w-4" />
                      Aprovar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleStatusUpdate(content.id, "rejected")}
                      className="text-red-600"
                    >
                      <X className="mr-2 h-4 w-4" />
                      Rejeitar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleStatusUpdate(content.id, "review")}
                      className="text-yellow-600"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Revisar
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
