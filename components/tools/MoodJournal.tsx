"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, TrendingUp, Brain, Filter } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface MoodEntry {
  id: string
  date: Date
  mood: number
  note: string
  tags: string[]
  aiInsight?: string
}

const SAMPLE_ENTRIES: MoodEntry[] = [
  {
    id: "1",
    date: new Date(2024, 0, 15),
    mood: 4,
    note: "Had a great day at work. Completed my project and received positive feedback from my manager.",
    tags: ["work", "achievement"],
    aiInsight: "Your mood improved significantly after completing work tasks. Consider setting more achievable daily goals."
  },
  {
    id: "2",
    date: new Date(2024, 0, 14),
    mood: 2,
    note: "Feeling overwhelmed with deadlines. Need to take a step back and prioritize.",
    tags: ["stress", "work"],
    aiInsight: "Stress levels are high. Try the 5-4-3-2-1 grounding technique when feeling overwhelmed."
  },
  {
    id: "3",
    date: new Date(2024, 0, 13),
    mood: 3,
    note: "Average day. Nothing particularly good or bad happened.",
    tags: ["neutral"],
    aiInsight: "Neutral days are normal. Consider adding small positive activities to boost mood."
  }
]

export function MoodJournal() {
  const [entries, setEntries] = useState<MoodEntry[]>(SAMPLE_ENTRIES)
  const [selectedEntry, setSelectedEntry] = useState<MoodEntry | null>(null)
  const [filter, setFilter] = useState<"all" | "positive" | "negative" | "neutral">("all")

  const getMoodEmoji = (mood: number) => {
    const emojis = ["😢", "😔", "😐", "😊", "😄"]
    return emojis[mood - 1] || "😐"
  }

  const getMoodColor = (mood: number) => {
    if (mood >= 4) return "text-sage-green bg-sage-green/20"
    if (mood <= 2) return "text-blush-pink bg-blush-pink/20"
    return "text-golden-yellow bg-golden-yellow/20"
  }

  const filteredEntries = entries.filter(entry => {
    if (filter === "all") return true
    if (filter === "positive") return entry.mood >= 4
    if (filter === "negative") return entry.mood <= 2
    if (filter === "neutral") return entry.mood === 3
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Mood Journal</h2>
          <p className="text-muted-foreground">Track your emotional journey</p>
        </div>
        <Button className="bg-sage-green hover:bg-sage-green/90">
          <Calendar className="w-4 h-4 mr-2" />
          Add Entry
        </Button>
      </div>

      {/* Insights Summary */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-sky-blue/10 to-sage-green/10">
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Brain className="w-5 h-5 mr-2 text-sky-blue" />
            AI Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-sage-green">7</div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-sky-blue">3.2</div>
              <div className="text-sm text-muted-foreground">Avg Mood</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blush-pink">+15%</div>
              <div className="text-sm text-muted-foreground">Improvement</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filter */}
      <div className="flex items-center space-x-2">
        <Filter className="w-4 h-4 text-muted-foreground" />
        <div className="flex space-x-2">
          {[
            { key: "all", label: "All" },
            { key: "positive", label: "Positive" },
            { key: "negative", label: "Negative" },
            { key: "neutral", label: "Neutral" }
          ].map(({ key, label }) => (
            <Button
              key={key}
              variant={filter === key ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(key as any)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Entries List */}
      <div className="space-y-4">
        {filteredEntries.map((entry) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            className="cursor-pointer"
            onClick={() => setSelectedEntry(entry)}
          >
            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-2xl">{getMoodEmoji(entry.mood)}</span>
                      <div>
                        <div className="font-semibold text-foreground">
                          {entry.date.toLocaleDateString()}
                        </div>
                        <div className={`text-xs px-2 py-1 rounded-full ${getMoodColor(entry.mood)}`}>
                          {entry.mood === 1 ? "Very Sad" : 
                           entry.mood === 2 ? "Sad" : 
                           entry.mood === 3 ? "Neutral" : 
                           entry.mood === 4 ? "Good" : "Great"}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-2">{entry.note}</p>
                    <div className="flex flex-wrap gap-1">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-muted-foreground/20 text-muted-foreground px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <TrendingUp className="w-5 h-5 text-muted-foreground/50" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Entry Detail Modal */}
      {selectedEntry && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedEntry(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background rounded-lg p-6 max-w-md w-full border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Entry Details</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedEntry(null)}
              >
                ×
              </Button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{getMoodEmoji(selectedEntry.mood)}</span>
                <div>
                  <div className="font-semibold text-foreground">{selectedEntry.date.toLocaleDateString()}</div>
                  <div className={`text-sm px-2 py-1 rounded-full ${getMoodColor(selectedEntry.mood)}`}>
                    {selectedEntry.mood === 1 ? "Very Sad" : 
                     selectedEntry.mood === 2 ? "Sad" : 
                     selectedEntry.mood === 3 ? "Neutral" : 
                     selectedEntry.mood === 4 ? "Good" : "Great"}
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-2 text-foreground">Note</h4>
                <p className="text-muted-foreground text-sm">{selectedEntry.note}</p>
              </div>
              
              {selectedEntry.aiInsight && (
                <div className="bg-sky-blue/10 p-3 rounded-lg">
                  <h4 className="font-medium text-sky-blue mb-1">AI Insight</h4>
                  <p className="text-sky-blue/80 text-sm">{selectedEntry.aiInsight}</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
