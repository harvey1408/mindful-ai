"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Heart, Smile, Frown, Meh, Laugh } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LeafIcon, FlowerIcon } from "@/components/ui/botanical-elements"

const MOOD_EMOJIS = [
  { emoji: "😢", label: "Very Sad", value: 1, color: "bg-blush-pink/20 text-blush-pink border-blush-pink/30" },
  { emoji: "😔", label: "Sad", value: 2, color: "bg-peach/20 text-peach border-peach/30" },
  { emoji: "😐", label: "Neutral", value: 3, color: "bg-golden-yellow/20 text-golden-yellow border-golden-yellow/30" },
  { emoji: "😊", label: "Good", value: 4, color: "bg-sage-green/20 text-sage-green border-sage-green/30" },
  { emoji: "😄", label: "Great", value: 5, color: "bg-sky-blue/20 text-sky-blue border-sky-blue/30" }
]

interface MoodTrackerProps {
  onMoodSubmit: (mood: number, note?: string) => void
}

export function MoodTracker({ onMoodSubmit }: MoodTrackerProps) {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [note, setNote] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = () => {
    if (selectedMood) {
      onMoodSubmit(selectedMood, note)
      setIsSubmitted(true)
      setTimeout(() => {
        setSelectedMood(null)
        setNote("")
        setIsSubmitted(false)
      }, 2000)
    }
  }

  if (isSubmitted) {
    return (
      <Card className="border-0 shadow-lg bg-gradient-to-br from-secondary/20 to-primary/10">
        <CardContent className="p-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-sage-green rounded-full flex items-center justify-center mb-4 relative"
          >
            <Heart className="w-8 h-8 text-white" />
            <motion.div
              className="absolute -top-1 -right-1"
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <FlowerIcon className="w-6 h-6 text-accent" />
            </motion.div>
          </motion.div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Thank you!</h3>
          <p className="text-muted-foreground">Your mood has been recorded</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <Heart className="w-5 h-5 mr-2 text-blush-pink" />
          How are you feeling today?
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Mood Selection */}
        <div className="grid grid-cols-5 gap-3">
          {MOOD_EMOJIS.map((mood) => (
            <motion.button
              key={mood.value}
              onClick={() => setSelectedMood(mood.value)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                selectedMood === mood.value
                  ? `${mood.color} border-current shadow-lg`
                  : "border-border hover:border-muted-foreground/30 bg-background"
              }`}
            >
              <div className="text-2xl mb-2">{mood.emoji}</div>
              <div className="text-xs text-muted-foreground">{mood.label}</div>
            </motion.button>
          ))}
        </div>

        {/* Quick Note */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground flex items-center space-x-2">
            <LeafIcon className="w-4 h-4 text-primary" />
            <span>Add a quick note (optional)</span>
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full p-4 border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background text-foreground placeholder:text-muted-foreground/70 transition-all duration-200 hover:border-muted-foreground/50"
            rows={3}
          />
        </div>

        {/* Submit Button */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            onClick={handleSubmit}
            disabled={!selectedMood}
            className="w-full soft-button"
          >
            <span className="flex items-center space-x-2">
              <span>Record Mood</span>
              <FlowerIcon className="w-4 h-4" />
            </span>
          </Button>
        </motion.div>
      </CardContent>
    </Card>
  )
}
