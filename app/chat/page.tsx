"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Phone, AlertCircle } from "lucide-react"
import { ChatMessage } from "@/components/chat/ChatMessage"
import { ChatInput } from "@/components/chat/ChatInput"
import { AIThinkingIndicator } from "@/components/chat/AIThinkingIndicator"
import { Button } from "@/components/ui/button"

interface Message {
  id: string
  text: string
  sender: "user" | "ai"
  timestamp: Date
  reasoning?: string
  suggestions?: string[]
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    text: "Hello! I'm your AI mental health companion. How are you feeling today?",
    sender: "ai",
    timestamp: new Date(),
    suggestions: ["I'm feeling anxious", "I'm doing okay", "I need help with something"]
  }
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [isAIThinking, setIsAIThinking] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isAIThinking])

  const simulateAIResponse = (userMessage: string): Promise<Message> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const responses = [
          {
            text: "I understand you're feeling that way. Let's work through this together. Can you tell me more about what's on your mind?",
            reasoning: "User seems to be expressing emotional distress",
            suggestions: ["I'm feeling overwhelmed", "I can't sleep", "I'm worried about work"]
          },
          {
            text: "That's great to hear! It sounds like you're in a good place today. What's contributing to your positive mood?",
            reasoning: "User expressed positive emotions",
            suggestions: ["I had a good day", "I'm grateful for something", "I want to maintain this feeling"]
          },
          {
            text: "I'm here to listen and support you. Sometimes it helps to talk through our feelings. What would you like to focus on?",
            reasoning: "User needs general emotional support",
            suggestions: ["I need coping strategies", "I want to set goals", "I'm looking for resources"]
          }
        ]
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)]
        
        resolve({
          id: Date.now().toString(),
          text: randomResponse.text,
          sender: "ai",
          timestamp: new Date(),
          reasoning: randomResponse.reasoning,
          suggestions: randomResponse.suggestions
        })
      }, 1500 + Math.random() * 1000) // Random delay between 1.5-2.5 seconds
    })
  }

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsAIThinking(true)

    try {
      const aiResponse = await simulateAIResponse(text)
      setMessages(prev => [...prev, aiResponse])
    } catch (error) {
      console.error("Error getting AI response:", error)
    } finally {
      setIsAIThinking(false)
    }
  }

  const handleVoiceInput = () => {
    setIsRecording(!isRecording)
    // In a real app, this would integrate with speech recognition
  }

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion)
  }

  const handleEscalateToHuman = () => {
    // In a real app, this would connect to human support
    alert("Connecting you to a human counselor...")
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-sky-blue/10 to-sage-green/10">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-background/80 backdrop-blur-sm border-b border-border p-4 flex items-center justify-between"
      >
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-foreground">AI Companion</h1>
            <p className="text-sm text-sage-green">Online • Always here for you</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleEscalateToHuman}
          className="text-blush-pink border-blush-pink/30 hover:bg-blush-pink/10"
        >
          <Phone className="w-4 h-4 mr-2" />
          Human Support
        </Button>
      </motion.header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        
        {isAIThinking && <AIThinkingIndicator />}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
        onVoiceInput={handleVoiceInput}
        isRecording={isRecording}
      />
    </div>
  )
}
