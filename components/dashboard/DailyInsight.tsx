"use client"

import { motion } from "framer-motion"
import { Lightbulb, TrendingUp, Target } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const INSIGHTS = [
  {
    type: "streak",
    title: "7-Day Mood Streak",
    description: "You've been tracking your mood consistently for 7 days!",
    icon: TrendingUp,
    color: "text-sage-green"
  },
  {
    type: "improvement",
    title: "Mood Improvement",
    description: "Your average mood has improved by 15% this week",
    icon: Target,
    color: "text-sky-blue"
  },
  {
    type: "tip",
    title: "Daily Tip",
    description: "Try taking 3 deep breaths when you feel overwhelmed",
    icon: Lightbulb,
    color: "text-golden-yellow"
  }
]

export function DailyInsight() {
  // Use the first insight to ensure consistent server/client rendering
  // This prevents hydration mismatch from Math.random()
  const insight = INSIGHTS[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="border-0 shadow-lg bg-gradient-to-r from-sky-blue/10 to-sage-green/10">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center text-lg">
            <insight.icon className={`w-5 h-5 mr-2 ${insight.color}`} />
            Daily Insight
          </CardTitle>
        </CardHeader>
        <CardContent>
          <h3 className="font-semibold text-foreground mb-2">{insight.title}</h3>
          <p className="text-muted-foreground text-sm">{insight.description}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
