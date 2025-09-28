"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, User, Calendar, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ProfileSetupScreenProps {
  onBack: () => void
  onNext: () => void
}

const MENTAL_HEALTH_GOALS = [
  "Reduce anxiety",
  "Build resilience",
  "Improve sleep",
  "Manage stress",
  "Boost mood",
  "Build confidence",
  "Improve focus",
  "Better relationships"
]

export function ProfileSetupScreen({ onBack, onNext }: ProfileSetupScreenProps) {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [gender, setGender] = useState("")
  const [selectedGoals, setSelectedGoals] = useState<string[]>([])

  const handleGoalToggle = (goal: string) => {
    setSelectedGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal)
        : [...prev, goal]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onNext()
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-br from-sky-blue/10 to-sage-green/10 flex items-center justify-center p-4"
    >
      <div className="max-w-md w-full">
        <Card className="border-0 shadow-xl bg-background/90 backdrop-blur-sm">
          <CardHeader className="text-center pb-4">
            <motion.button
              onClick={onBack}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute left-4 top-4 p-2 hover:bg-muted/50 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-muted-foreground" />
            </motion.button>
            <CardTitle className="text-2xl font-bold text-foreground">Tell Us About Yourself</CardTitle>
            <p className="text-muted-foreground">Help us personalize your experience</p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    Full Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="age" className="text-sm font-medium text-foreground flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Age
                    </label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="25"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      min="13"
                      max="120"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="gender" className="text-sm font-medium text-foreground">
                      Gender
                    </label>
                    <select
                      id="gender"
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
                      required
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="non-binary">Non-binary</option>
                      <option value="prefer-not-to-say">Prefer not to say</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Mental Health Goals */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground flex items-center">
                  <Target className="w-4 h-4 mr-2" />
                  What are your mental health goals? (Select all that apply)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {MENTAL_HEALTH_GOALS.map((goal) => (
                    <motion.button
                      key={goal}
                      type="button"
                      onClick={() => handleGoalToggle(goal)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-3 text-sm rounded-lg border-2 transition-all ${
                        selectedGoals.includes(goal)
                          ? "border-sage-green bg-sage-green/20 text-sage-green"
                          : "border-border bg-background text-foreground hover:border-muted-foreground/50"
                      }`}
                    >
                      {goal}
                    </motion.button>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-sage-green to-sky-blue hover:from-sage-green/90 hover:to-sky-blue/90 text-white font-semibold py-3 rounded-xl"
                  disabled={!name || !age || !gender || selectedGoals.length === 0}
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            </form>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
