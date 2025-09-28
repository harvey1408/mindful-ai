"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, Menu, User, Sun } from "lucide-react"
import { MoodTracker } from "@/components/dashboard/MoodTracker"
import { AIRecommendations } from "@/components/dashboard/AIRecommendations"
import { QuickActions } from "@/components/dashboard/QuickActions"
import { DailyInsight } from "@/components/dashboard/DailyInsight"
import { Button } from "@/components/ui/button"
import { BotanicalBackground, LeafIcon } from "@/components/ui/botanical-elements"
import { ResponsiveLayout } from "@/components/layout/ResponsiveLayout"

export default function Dashboard() {
  const [moodHistory, setMoodHistory] = useState<Array<{ mood: number; note?: string; date: Date }>>([])

  const handleMoodSubmit = (mood: number, note?: string) => {
    setMoodHistory(prev => [...prev, { mood, note, date: new Date() }])
  }

  const handleRecommendationClick = (recommendation: any) => {
    console.log("Recommendation clicked:", recommendation)
    // Handle recommendation click
  }

  const handleActionClick = (action: any) => {
    console.log("Action clicked:", action)
    // Handle action click
  }

  return (
    <ResponsiveLayout>
      <BotanicalBackground />
      
      {/* Mobile Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50 md:hidden"
      >
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="hover:bg-muted/50">
              <Menu className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-foreground">MindfulAI</h1>
              <p className="text-sm text-muted-foreground flex items-center space-x-1">
                <Sun className="w-4 h-4 text-accent" />
                <span>Good morning! 👋</span>
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="hover:bg-muted/50">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="hover:bg-muted/50">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Main Content */}
      <main className="max-w-md mx-auto px-4 py-6 space-y-6 relative z-10 md:hidden">
        {/* Daily Insight */}
        <DailyInsight />

        {/* Mood Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <MoodTracker onMoodSubmit={handleMoodSubmit} />
        </motion.div>

        {/* AI Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <AIRecommendations onRecommendationClick={handleRecommendationClick} />
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <QuickActions onActionClick={handleActionClick} />
        </motion.div>

        {/* Recent Activity */}
        {moodHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="floating-card bg-background/90 backdrop-blur-sm p-4"
          >
            <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
              <LeafIcon className="w-4 h-4 text-primary" />
              <span>Recent Mood Entries</span>
            </h3>
            <div className="space-y-2">
              {moodHistory.slice(-3).map((entry, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-xl hover:bg-muted/70 transition-colors cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">
                      {entry.mood === 1 ? "😢" : entry.mood === 2 ? "😔" : entry.mood === 3 ? "😐" : entry.mood === 4 ? "😊" : "😄"}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {entry.date.toLocaleDateString()}
                    </span>
                  </div>
                  {entry.note && (
                    <p className="text-xs text-muted-foreground max-w-32 truncate">
                      {entry.note}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </main>

      {/* Desktop Content */}
      <div className="hidden md:block space-y-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="text-3xl font-bold text-foreground">Welcome back!</h1>
          <p className="text-muted-foreground flex items-center justify-center space-x-2">
            <Sun className="w-5 h-5 text-accent" />
            <span>Good morning! Ready to check in with yourself?</span>
          </p>
        </motion.div>

        {/* Grid Layout for Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <MoodTracker onMoodSubmit={handleMoodSubmit} />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <DailyInsight />
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AIRecommendations onRecommendationClick={handleRecommendationClick} />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <QuickActions onActionClick={handleActionClick} />
            </motion.div>
          </div>
        </div>

        {/* Recent Activity for Desktop */}
        {moodHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="floating-card bg-background/90 backdrop-blur-sm p-6"
          >
            <h3 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
              <LeafIcon className="w-5 h-5 text-primary" />
              <span>Recent Mood Entries</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {moodHistory.slice(-3).map((entry, index) => (
                <motion.div 
                  key={index} 
                  className="p-4 bg-muted/50 rounded-xl hover:bg-muted/70 transition-colors cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-2xl">
                      {entry.mood === 1 ? "😢" : entry.mood === 2 ? "😔" : entry.mood === 3 ? "😐" : entry.mood === 4 ? "😊" : "😄"}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {entry.date.toLocaleDateString()}
                    </span>
                  </div>
                  {entry.note && (
                    <p className="text-sm text-muted-foreground">
                      {entry.note}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </ResponsiveLayout>
  )
}
