"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Mic, MicOff, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ChatInputProps {
  onSendMessage: (message: string) => void
  onVoiceInput: () => void
  isRecording: boolean
  disabled?: boolean
}

export function ChatInput({ onSendMessage, onVoiceInput, isRecording, disabled }: ChatInputProps) {
  const [message, setMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() && !disabled) {
      onSendMessage(message.trim())
      setMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-background border-t border-border p-4"
    >
      <form onSubmit={handleSubmit} className="flex items-end space-x-3">
        {/* Text Input */}
        <div className="flex-1">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={disabled}
            className="w-full p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed bg-background text-foreground"
            rows={1}
            style={{ minHeight: "44px", maxHeight: "120px" }}
          />
        </div>

        {/* Voice Input Button */}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onVoiceInput}
          disabled={disabled}
          className={`w-11 h-11 p-0 ${
            isRecording
              ? "bg-blush-pink text-white border-blush-pink"
              : "hover:bg-muted"
          }`}
        >
          {isRecording ? (
            <MicOff className="w-4 h-4" />
          ) : (
            <Mic className="w-4 h-4" />
          )}
        </Button>

        {/* Send Button */}
        <Button
          type="submit"
          size="sm"
          disabled={!message.trim() || disabled}
          className="w-11 h-11 p-0 bg-sage-green hover:bg-sage-green/90"
        >
          <Send className="w-4 h-4" />
        </Button>
      </form>

      {/* Recording Indicator */}
      {isRecording && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center space-x-2 mt-2 text-blush-pink"
        >
          <div className="w-2 h-2 bg-blush-pink rounded-full animate-pulse" />
          <span className="text-sm">Recording...</span>
        </motion.div>
      )}

      {/* Escalation Option */}
      <div className="mt-3 text-center">
        <button className="text-xs text-muted-foreground hover:text-foreground flex items-center justify-center space-x-1 mx-auto cursor-pointer">
          <AlertCircle className="w-3 h-3" />
          <span>Need human support? Tap here</span>
        </button>
      </div>
    </motion.div>
  )
}
