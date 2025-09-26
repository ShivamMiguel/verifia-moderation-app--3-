"use client"

import { motion } from "framer-motion"
import { Eye, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ContentCard } from "@/components/content-card"
import { useContents } from "@/hooks/use-contents"
import { Skeleton } from "@/components/ui/skeleton"

export default function ReviewPage() {
  const { reviewContents, loading, updateContentStatus } = useContents()

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="h-80">
              <CardContent className="p-4">
                <Skeleton className="h-4 w-20 mb-3" />
                <Skeleton className="h-32 w-full mb-4" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-2 w-full mb-4" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 flex-1" />
                  <Skeleton className="h-8 flex-1" />
                  <Skeleton className="h-8 w-8" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-yellow-500/10 rounded-lg">
          <Eye className="h-6 w-6 text-yellow-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Revisão de Conteúdo</h1>
          <p className="text-muted-foreground">
            {reviewContents.length} conteúdo{reviewContents.length !== 1 ? "s" : ""} aguardando revisão
          </p>
        </div>
      </div>

      {reviewContents.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-12"
        >
          <Card className="w-full max-w-md text-center">
            <CardHeader>
              <div className="mx-auto p-3 bg-green-500/10 rounded-full w-fit mb-4">
                <AlertCircle className="h-8 w-8 text-green-500" />
              </div>
              <CardTitle>Nenhum conteúdo para revisar</CardTitle>
              <CardDescription>Todos os conteúdos foram processados. Ótimo trabalho!</CardDescription>
            </CardHeader>
          </Card>
        </motion.div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviewContents.map((content, index) => (
            <motion.div
              key={content.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ContentCard content={content} onStatusUpdate={updateContentStatus} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}
