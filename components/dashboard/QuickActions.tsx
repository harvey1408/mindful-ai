"use client"

import { motion } from "framer-motion"
import { MessageCircle, BarChart3, Users, Calendar, BookOpen, Settings } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const QUICK_ACTIONS = [
  {
    id: "chat",
    title: "Chat with AI",
    description: "Get instant support",
    icon: MessageCircle,
    color: "bg-sky-blue",
    href: "/chat"
  },
  {
    id: "progress",
    title: "Progress Tracker",
    description: "View your journey",
    icon: BarChart3,
    color: "bg-sage-green",
    href: "/progress"
  },
  {
    id: "community",
    title: "Community",
    description: "Connect with others",
    icon: Users,
    color: "bg-blush-pink",
    href: "/community"
  },
  {
    id: "schedule",
    title: "Schedule Session",
    description: "Book therapy",
    icon: Calendar,
    color: "bg-peach",
    href: "/schedule"
  },
  {
    id: "resources",
    title: "Resources",
    description: "Articles & videos",
    icon: BookOpen,
    color: "bg-sky-blue/80",
    href: "/resources"
  },
  {
    id: "settings",
    title: "Settings",
    description: "Customize your experience",
    icon: Settings,
    color: "bg-muted-foreground",
    href: "/settings"
  }
]

interface QuickActionsProps {
  onActionClick: (action: any) => void
}

export function QuickActions({ onActionClick }: QuickActionsProps) {
  return (
    <Card className="border-0 shadow-lg">
      <CardContent className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {QUICK_ACTIONS.map((action, index) => (
            <motion.button
              key={action.id}
              onClick={() => onActionClick(action)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-lg border border-border hover:border-muted-foreground/50 transition-colors text-left"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${action.color}`}>
                  <action.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-sm">{action.title}</h3>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
