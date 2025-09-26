"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, X, Eye, ImageIcon, FileText } from "lucide-react"
import type { Content } from "@/types"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"

interface ContentCardProps {
  content: Content
  onStatusUpdate: (id: string, status: "approved" | "rejected" | "review") => void
}

export function ContentCard({ content, onStatusUpdate }: ContentCardProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleStatusUpdate = async (status: "approved" | "rejected" | "review") => {
    setLoading(true)
    try {
      await onStatusUpdate(content.id, status)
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
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="h-full flex flex-col">
        <CardContent className="p-4 flex-1">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              {content.type === "image" ? (
                <ImageIcon className="h-4 w-4 text-rs-purple-400" />
              ) : (
                <FileText className="h-4 w-4 text-rs-purple-400" />
              )}
              <Badge variant="outline" className="text-xs">
                {content.type === "image" ? "Imagem" : "Texto"}
              </Badge>
            </div>
            <span className="text-xs text-muted-foreground font-mono">#{content.id}</span>
          </div>

          <div className="mb-4">
            {content.type === "image" ? (
              <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                <img src={content.data || "/placeholder.svg"} alt="Conteúdo" className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm line-clamp-3">{content.data}</p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Score</span>
              <span className="text-xs font-medium">{Math.round(content.score * 100)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  content.score >= 0.8 ? "bg-green-500" : content.score >= 0.5 ? "bg-yellow-500" : "bg-red-500"
                }`}
                style={{ width: `${content.score * 100}%` }}
              />
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <div className="flex gap-2 w-full">
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusUpdate("approved")}
              disabled={loading}
              className="flex-1 text-green-600 border-green-600 hover:bg-green-600 hover:text-white"
            >
              <Check className="h-3 w-3 mr-1" />
              Aprovar
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusUpdate("rejected")}
              disabled={loading}
              className="flex-1 text-red-600 border-red-600 hover:bg-red-600 hover:text-white"
            >
              <X className="h-3 w-3 mr-1" />
              Rejeitar
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleStatusUpdate("review")}
              disabled={loading}
              className="text-yellow-600 border-yellow-600 hover:bg-yellow-600 hover:text-white"
            >
              <Eye className="h-3 w-3" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
