"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Target, Plus, CheckCircle, Circle, TrendingUp, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Goal {
  id: string
  title: string
  description: string
  targetDate: Date
  progress: number
  completed: boolean
  category: string
  milestones: Milestone[]
}

interface Milestone {
  id: string
  title: string
  completed: boolean
  targetDate: Date
}

const SAMPLE_GOALS: Goal[] = [
  {
    id: "1",
    title: "Daily Meditation Practice",
    description: "Meditate for 10 minutes every day to improve mindfulness",
    targetDate: new Date(2024, 2, 15),
    progress: 75,
    completed: false,
    category: "Mindfulness",
    milestones: [
      { id: "1-1", title: "Week 1: Establish routine", completed: true, targetDate: new Date(2024, 0, 15) },
      { id: "1-2", title: "Week 2: Increase to 15 minutes", completed: true, targetDate: new Date(2024, 0, 22) },
      { id: "1-3", title: "Week 3: Try different techniques", completed: false, targetDate: new Date(2024, 0, 29) },
      { id: "1-4", title: "Week 4: Maintain consistency", completed: false, targetDate: new Date(2024, 1, 5) }
    ]
  },
  {
    id: "2",
    title: "Reduce Anxiety Levels",
    description: "Use coping strategies to manage anxiety in daily life",
    targetDate: new Date(2024, 3, 1),
    progress: 45,
    completed: false,
    category: "Mental Health",
    milestones: [
      { id: "2-1", title: "Learn 3 breathing techniques", completed: true, targetDate: new Date(2024, 0, 10) },
      { id: "2-2", title: "Practice daily grounding exercises", completed: true, targetDate: new Date(2024, 0, 20) },
      { id: "2-3", title: "Identify anxiety triggers", completed: false, targetDate: new Date(2024, 1, 1) },
      { id: "2-4", title: "Implement coping strategies", completed: false, targetDate: new Date(2024, 1, 15) }
    ]
  },
  {
    id: "3",
    title: "Improve Sleep Quality",
    description: "Establish a consistent sleep schedule and bedtime routine",
    targetDate: new Date(2024, 2, 1),
    progress: 90,
    completed: false,
    category: "Wellness",
    milestones: [
      { id: "3-1", title: "Set consistent bedtime", completed: true, targetDate: new Date(2024, 0, 5) },
      { id: "3-2", title: "Create bedtime routine", completed: true, targetDate: new Date(2024, 0, 12) },
      { id: "3-3", title: "Limit screen time before bed", completed: true, targetDate: new Date(2024, 0, 19) },
      { id: "3-4", title: "Track sleep quality for 2 weeks", completed: false, targetDate: new Date(2024, 1, 2) }
    ]
  }
]

export function GoalSetting() {
  const [goals, setGoals] = useState<Goal[]>(SAMPLE_GOALS)
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null)
  const [showAddGoal, setShowAddGoal] = useState(false)
  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    category: "Wellness"
  })

  const handleAddGoal = () => {
    if (newGoal.title && newGoal.description) {
      const goal: Goal = {
        id: Date.now().toString(),
        title: newGoal.title,
        description: newGoal.description,
        targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        progress: 0,
        completed: false,
        category: newGoal.category,
        milestones: []
      }
      setGoals(prev => [...prev, goal])
      setNewGoal({ title: "", description: "", category: "Wellness" })
      setShowAddGoal(false)
    }
  }

  const handleMilestoneToggle = (goalId: string, milestoneId: string) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const updatedMilestones = goal.milestones.map(milestone => 
          milestone.id === milestoneId 
            ? { ...milestone, completed: !milestone.completed }
            : milestone
        )
        const completedCount = updatedMilestones.filter(m => m.completed).length
        const progress = (completedCount / updatedMilestones.length) * 100
        return { ...goal, milestones: updatedMilestones, progress }
      }
      return goal
    }))
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-sage-green"
    if (progress >= 60) return "bg-sky-blue"
    if (progress >= 40) return "bg-golden-yellow"
    return "bg-blush-pink"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Goal Setting</h2>
          <p className="text-muted-foreground">Track your progress and achievements</p>
        </div>
        <Button 
          onClick={() => setShowAddGoal(true)}
          className="bg-sage-green hover:bg-sage-green/90"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Goal
        </Button>
      </div>

      {/* Progress Overview */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-sage-green/10 to-sky-blue/10">
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <TrendingUp className="w-5 h-5 mr-2 text-sage-green" />
            Overall Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-sage-green">
                {goals.filter(g => g.completed).length}
              </div>
              <div className="text-sm text-muted-foreground">Completed Goals</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-sky-blue">
                {Math.round(goals.reduce((acc, goal) => acc + goal.progress, 0) / goals.length)}%
              </div>
              <div className="text-sm text-muted-foreground">Average Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-golden-yellow">
                {goals.filter(g => !g.completed).length}
              </div>
              <div className="text-sm text-muted-foreground">Active Goals</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals List */}
      <div className="space-y-4">
        {goals.map((goal) => (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            className="cursor-pointer"
            onClick={() => setSelectedGoal(goal)}
          >
            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <Target className="w-5 h-5 text-sky-blue" />
                      <div>
                        <h3 className="font-semibold text-foreground">{goal.title}</h3>
                        <p className="text-sm text-muted-foreground">{goal.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-3">
                      <span className="text-xs bg-muted-foreground/20 text-muted-foreground px-2 py-1 rounded">
                        {goal.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {goal.targetDate.toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-muted-foreground/30 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${getProgressColor(goal.progress)}`}
                          style={{ width: `${goal.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">
                        {Math.round(goal.progress)}%
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Add Goal Modal */}
      {showAddGoal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowAddGoal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background rounded-lg p-6 max-w-md w-full border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-foreground mb-4">Add New Goal</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Goal Title</label>
                <Input
                  value={newGoal.title}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter your goal"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-foreground">Description</label>
                <textarea
                  value={newGoal.description}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your goal in detail"
                  className="w-full p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background text-foreground"
                  rows={3}
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-foreground">Category</label>
                <select
                  value={newGoal.category}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background text-foreground"
                >
                  <option value="Wellness">Wellness</option>
                  <option value="Mental Health">Mental Health</option>
                  <option value="Mindfulness">Mindfulness</option>
                  <option value="Relationships">Relationships</option>
                  <option value="Career">Career</option>
                </select>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowAddGoal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddGoal}
                className="flex-1 bg-sage-green hover:bg-sage-green/90"
              >
                Add Goal
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Goal Detail Modal */}
      {selectedGoal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedGoal(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background rounded-lg p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">{selectedGoal.title}</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedGoal(null)}
              >
                ×
              </Button>
            </div>
            
            <div className="space-y-4">
              <p className="text-muted-foreground">{selectedGoal.description}</p>
              
              <div className="flex items-center space-x-4">
                <span className="text-sm bg-muted-foreground/20 text-muted-foreground px-2 py-1 rounded">
                  {selectedGoal.category}
                </span>
                <span className="text-sm text-muted-foreground">
                  Target: {selectedGoal.targetDate.toLocaleDateString()}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-muted-foreground/30 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${getProgressColor(selectedGoal.progress)}`}
                    style={{ width: `${selectedGoal.progress}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {Math.round(selectedGoal.progress)}%
                </span>
              </div>
              
              <div>
                <h4 className="font-medium text-foreground mb-3">Milestones</h4>
                <div className="space-y-2">
                  {selectedGoal.milestones.map((milestone) => (
                    <div
                      key={milestone.id}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted"
                    >
                      <button
                        onClick={() => handleMilestoneToggle(selectedGoal.id, milestone.id)}
                        className="flex-shrink-0"
                      >
                        {milestone.completed ? (
                          <CheckCircle className="w-5 h-5 text-sage-green" />
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground" />
                        )}
                      </button>
                      <div className="flex-1">
                        <p className={`text-sm ${milestone.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                          {milestone.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {milestone.targetDate.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
