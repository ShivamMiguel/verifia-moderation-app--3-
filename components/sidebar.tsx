"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { FileText, Eye, Settings, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/ui/logo"

const menuItems = [
  {
    title: "Conteúdos",
    href: "/dashboard",
    icon: FileText,
  },
  {
    title: "Revisão",
    href: "/dashboard/review",
    icon: Eye,
  },
  {
    title: "Configurações",
    href: "/dashboard/settings",
    icon: Settings,
  },
]

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Mobile overlay */}
      {!isCollapsed && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsCollapsed(true)} />
      )}

      <motion.aside
        initial={false}
        animate={{
          width: isCollapsed ? 80 : 280,
          x: 0,
        }}
        className={cn(
          "fixed left-0 top-0 z-50 h-full bg-card border-r border-border",
          "lg:relative lg:translate-x-0",
          isCollapsed && "lg:w-20",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center justify-between px-4 border-b border-border">
            <motion.div animate={{ opacity: isCollapsed ? 0 : 1 }} className="flex items-center">
              <Logo size={isCollapsed ? "sm" : "md"} />
            </motion.div>

            <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(!isCollapsed)} className="lg:hidden">
              {isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 p-4">
            {menuItems.map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon

              return (
                <Link key={item.href} href={item.href}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                      "hover:bg-accent hover:text-accent-foreground",
                      isActive && "bg-rs-purple-500 text-white hover:bg-rs-purple-400",
                    )}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    <motion.span animate={{ opacity: isCollapsed ? 0 : 1 }} className="truncate">
                      {item.title}
                    </motion.span>
                  </motion.div>
                </Link>
              )
            })}
          </nav>
        </div>
      </motion.aside>

      {/* Toggle button for desktop */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="fixed left-4 top-4 z-40 hidden lg:flex"
      >
        <Menu className="h-4 w-4" />
      </Button>
    </>
  )
}
