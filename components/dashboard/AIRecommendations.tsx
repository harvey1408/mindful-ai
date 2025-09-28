"use client"

import { motion } from "framer-motion"
import { Brain, Sparkles, Play, BookOpen, Wind } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const RECOMMENDATIONS = [
  {
    id: 1,
    type: "breathing",
    title: "5-Minute Breathing Exercise",
    description: "Based on your recent stress levels, try this calming breathing technique",
    icon: Wind,
    color: "bg-sky-blue/20 text-sky-blue border-sky-blue/30",
    action: "Start Exercise"
  },
  {
    id: 2,
    type: "article",
    title: "Managing Anxiety in Daily Life",
    description: "Read about practical strategies for reducing anxiety throughout your day",
    icon: BookOpen,
    color: "bg-sage-green/20 text-sage-green border-sage-green/30",
    action: "Read Article"
  },
  {
    id: 3,
    type: "meditation",
    title: "Mindfulness Meditation",
    description: "A 10-minute guided meditation to help you stay present and centered",
    icon: Play,
    color: "bg-blush-pink/20 text-blush-pink border-blush-pink/30",
    action: "Start Meditation"
  }
]

interface AIRecommendationsProps {
  onRecommendationClick: (recommendation: any) => void
}

export function AIRecommendations({ onRecommendationClick }: AIRecommendationsProps) {
  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <Brain className="w-5 h-5 mr-2 text-sky-blue" />
          <span>AI Recommendations</span>
          <Sparkles className="w-4 h-4 ml-2 text-golden-yellow" />
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Personalized suggestions based on your mood patterns
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {RECOMMENDATIONS.map((recommendation, index) => (
          <motion.div
            key={recommendation.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-lg border border-border hover:border-sky-blue/50 transition-colors cursor-pointer"
            onClick={() => onRecommendationClick(recommendation)}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${recommendation.color}`}>
                <recommendation.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-sm">{recommendation.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{recommendation.description}</p>
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2 text-xs"
                >
                  {recommendation.action}
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center pt-2"
        >
          <Button variant="ghost" size="sm" className="text-sky-blue">
            View All Recommendations
          </Button>
        </motion.div>
      </CardContent>
    </Card>
  )
}
