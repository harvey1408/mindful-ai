"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, BookOpen, Target, BarChart3 } from "lucide-react"
import { MoodJournal } from "@/components/tools/MoodJournal"
import { GoalSetting } from "@/components/tools/GoalSetting"
import { ResourceLibrary } from "@/components/tools/ResourceLibrary"
import { Button } from "@/components/ui/button"

type ToolTab = "journal" | "goals" | "resources"

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<ToolTab>("journal")

  const tabs = [
    { id: "journal" as ToolTab, label: "Mood Journal", icon: BarChart3 },
    { id: "goals" as ToolTab, label: "Goal Setting", icon: Target },
    { id: "resources" as ToolTab, label: "Resources", icon: BookOpen }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case "journal":
        return <MoodJournal />
      case "goals":
        return <GoalSetting />
      case "resources":
        return <ResourceLibrary />
      default:
        return <MoodJournal />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-blue/10 to-sage-green/10">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50"
      >
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-3 mb-4">
            <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Personalized Tools</h1>
              <p className="text-muted-foreground">Track your progress and discover resources</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-muted p-1 rounded-lg">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab(tab.id)}
                className="flex-1 flex items-center space-x-2"
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </motion.header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </main>
    </div>
  )
}
