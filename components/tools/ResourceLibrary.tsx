"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, BookOpen, Play, FileText, Filter, Star, Clock, User } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Resource {
  id: string
  title: string
  description: string
  type: "article" | "video" | "exercise" | "guide"
  category: string
  duration: string
  author: string
  rating: number
  tags: string[]
  url: string
  featured?: boolean
}

const SAMPLE_RESOURCES: Resource[] = [
  {
    id: "1",
    title: "Understanding Anxiety: A Complete Guide",
    description: "Learn about anxiety disorders, symptoms, and evidence-based treatment approaches.",
    type: "article",
    category: "Mental Health",
    duration: "15 min read",
    author: "Dr. Sarah Johnson",
    rating: 4.8,
    tags: ["anxiety", "mental health", "education"],
    url: "#",
    featured: true
  },
  {
    id: "2",
    title: "5-Minute Breathing Exercise for Stress Relief",
    description: "A guided breathing exercise to help you relax and reduce stress in just 5 minutes.",
    type: "exercise",
    category: "Mindfulness",
    duration: "5 min",
    author: "MindfulAI Team",
    rating: 4.9,
    tags: ["breathing", "stress relief", "quick"],
    url: "#"
  },
  {
    id: "3",
    title: "Building Resilience: Strategies for Tough Times",
    description: "Discover practical techniques to build emotional resilience and bounce back from challenges.",
    type: "video",
    category: "Wellness",
    duration: "12 min",
    author: "Dr. Michael Chen",
    rating: 4.7,
    tags: ["resilience", "coping", "strength"],
    url: "#"
  },
  {
    id: "4",
    title: "Sleep Hygiene: Your Guide to Better Rest",
    description: "Comprehensive guide to improving sleep quality through better sleep habits and routines.",
    type: "guide",
    category: "Wellness",
    duration: "20 min read",
    author: "Sleep Specialist Team",
    rating: 4.6,
    tags: ["sleep", "hygiene", "wellness"],
    url: "#"
  },
  {
    id: "5",
    title: "Mindfulness Meditation for Beginners",
    description: "Start your mindfulness journey with this beginner-friendly meditation practice.",
    type: "exercise",
    category: "Mindfulness",
    duration: "10 min",
    author: "MindfulAI Team",
    rating: 4.8,
    tags: ["meditation", "mindfulness", "beginner"],
    url: "#"
  },
  {
    id: "6",
    title: "Managing Depression: Evidence-Based Approaches",
    description: "Learn about depression, its symptoms, and effective treatment strategies.",
    type: "article",
    category: "Mental Health",
    duration: "18 min read",
    author: "Dr. Emily Rodriguez",
    rating: 4.7,
    tags: ["depression", "treatment", "mental health"],
    url: "#"
  }
]

export function ResourceLibrary() {
  const [resources, setResources] = useState<Resource[]>(SAMPLE_RESOURCES)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null)

  const categories = ["all", "Mental Health", "Mindfulness", "Wellness", "Relationships"]
  const types = ["all", "article", "video", "exercise", "guide"]

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory
    const matchesType = selectedType === "all" || resource.type === selectedType
    return matchesSearch && matchesCategory && matchesType
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "article": return <FileText className="w-4 h-4" />
      case "video": return <Play className="w-4 h-4" />
      case "exercise": return <BookOpen className="w-4 h-4" />
      case "guide": return <BookOpen className="w-4 h-4" />
      default: return <FileText className="w-4 h-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "article": return "bg-sky-blue/20 text-sky-blue border-sky-blue/30"
      case "video": return "bg-blush-pink/20 text-blush-pink border-blush-pink/30"
      case "exercise": return "bg-sage-green/20 text-sage-green border-sage-green/30"
      case "guide": return "bg-golden-yellow/20 text-golden-yellow border-golden-yellow/30"
      default: return "bg-muted-foreground/20 text-muted-foreground border-muted-foreground/30"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">Resource Library</h2>
        <p className="text-muted-foreground">Discover articles, exercises, and guides for your mental wellness</p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground/50 w-4 h-4" />
          <Input
            placeholder="Search resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Category:</span>
            <div className="flex space-x-1">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground">Type:</span>
          <div className="flex space-x-1">
            {types.map((type) => (
              <Button
                key={type}
                variant={selectedType === type ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType(type)}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Resources */}
      {searchQuery === "" && selectedCategory === "all" && selectedType === "all" && (
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Featured Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.filter(r => r.featured).map((resource) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer"
                onClick={() => setSelectedResource(resource)}
              >
                <Card className="border-0 shadow-lg bg-gradient-to-r from-sky-blue/10 to-sage-green/10">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getTypeColor(resource.type)}`}>
                        {getTypeIcon(resource.type)}
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-golden-yellow fill-current" />
                        <span className="text-sm font-medium">{resource.rating}</span>
                      </div>
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">{resource.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{resource.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{resource.duration}</span>
                      <span>{resource.author}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* All Resources */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {searchQuery || selectedCategory !== "all" || selectedType !== "all" ? "Search Results" : "All Resources"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((resource) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              className="cursor-pointer"
              onClick={() => setSelectedResource(resource)}
            >
              <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getTypeColor(resource.type)}`}>
                      {getTypeIcon(resource.type)}
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-golden-yellow fill-current" />
                      <span className="text-sm font-medium">{resource.rating}</span>
                    </div>
                  </div>
                  
                  <h4 className="font-semibold text-gray-900 mb-1">{resource.title}</h4>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{resource.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {resource.duration}
                    </span>
                    <span className="flex items-center">
                      <User className="w-3 h-3 mr-1" />
                      {resource.author}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {resource.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-muted-foreground/20 text-muted-foreground px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                    {resource.tags.length > 2 && (
                      <span className="text-xs text-muted-foreground">
                        +{resource.tags.length - 2} more
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Resource Detail Modal */}
      {selectedResource && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedResource(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getTypeColor(selectedResource.type)}`}>
                  {getTypeIcon(selectedResource.type)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{selectedResource.title}</h3>
                  <p className="text-sm text-muted-foreground">{selectedResource.category}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedResource(null)}
              >
                ×
              </Button>
            </div>
            
            <div className="space-y-4">
              <p className="text-muted-foreground">{selectedResource.description}</p>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {selectedResource.duration}
                </span>
                <span className="flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  {selectedResource.author}
                </span>
                <span className="flex items-center">
                  <Star className="w-4 h-4 mr-1 text-golden-yellow fill-current" />
                  {selectedResource.rating}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {selectedResource.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-sm bg-muted-foreground/20 text-muted-foreground px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-3 pt-4">
                <Button className="flex-1 bg-sage-green hover:bg-sage-green/90">
                  {selectedResource.type === "video" ? "Watch Now" : 
                   selectedResource.type === "exercise" ? "Start Exercise" : 
                   "Read Article"}
                </Button>
                <Button variant="outline">
                  Save for Later
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
