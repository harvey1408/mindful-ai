"use client"

import { motion } from "framer-motion"
import { User, Bot, Clock, AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ChatMessageProps {
  message: {
    id: string
    text: string
    sender: "user" | "ai"
    timestamp: Date
    reasoning?: string
    suggestions?: string[]
  }
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.sender === "user"

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}
    >
      <div className={`flex items-start space-x-2 max-w-[80%] ${isUser ? "flex-row-reverse space-x-reverse" : ""}`}>
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          isUser ? "bg-sage-green" : "bg-sky-blue"
        }`}>
          {isUser ? (
            <User className="w-4 h-4 text-white" />
          ) : (
            <Bot className="w-4 h-4 text-white" />
          )}
        </div>

        {/* Message Content */}
        <div className="space-y-2">
          <Card className={`border-0 shadow-sm ${
            isUser
              ? "bg-sage-green text-white"
              : "bg-background border border-border"
          }`}>
            <CardContent className="p-3">
              <p className="text-sm leading-relaxed">{message.text}</p>
            </CardContent>
          </Card>

          {/* AI Reasoning (subtle indicator) */}
          {!isUser && message.reasoning && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ delay: 0.5 }}
              className="text-xs text-muted-foreground flex items-center space-x-1"
            >
              <Clock className="w-3 h-3" />
              <span>AI considered your mood patterns and preferences</span>
            </motion.div>
          )}

          {/* Suggestions */}
          {!isUser && message.suggestions && message.suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="space-y-1"
            >
              {message.suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  className="text-xs bg-muted-foreground/20 hover:bg-muted-foreground/30 px-2 py-1 rounded-full transition-colors text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  {suggestion}
                </button>
              ))}
            </motion.div>
          )}

          {/* Timestamp */}
          <div className={`text-xs text-muted-foreground ${isUser ? "text-right" : "text-left"}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
