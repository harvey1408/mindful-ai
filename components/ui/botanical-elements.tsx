"use client"

import { motion } from "framer-motion"

export function LeafIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ rotate: -5 }}
      animate={{ rotate: [0, 2, -2, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M12 2C8 2 5 5 5 9C5 13 8 16 12 16C16 16 19 13 19 9C19 5 16 2 12 2Z"
        fill="currentColor"
        opacity="0.8"
      />
      <path
        d="M12 4C9 4 7 6 7 9C7 12 9 14 12 14C15 14 17 12 17 9C17 6 15 4 12 4Z"
        fill="currentColor"
        opacity="0.6"
      />
      <path
        d="M12 6C10 6 9 7 9 9C9 11 10 12 12 12C14 12 15 11 15 9C15 7 14 6 12 6Z"
        fill="currentColor"
        opacity="0.4"
      />
    </motion.svg>
  )
}

export function StemIcon({ className = "w-2 h-8" }: { className?: string }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 8 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ rotate: 0 }}
      animate={{ rotate: [0, 1, -1, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M4 0C4 0 2 4 2 8C2 12 4 16 4 20C4 24 2 28 2 32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </motion.svg>
  )
}

export function FlowerIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ scale: 1 }}
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.8" />
      <path
        d="M12 2C12 2 8 6 8 12C8 18 12 22 12 22C12 22 16 18 16 12C16 6 12 2 12 2Z"
        fill="currentColor"
        opacity="0.6"
      />
      <path
        d="M12 2C12 2 16 6 16 12C16 18 12 22 12 22C12 22 8 18 8 12C8 6 12 2 12 2Z"
        fill="currentColor"
        opacity="0.6"
      />
      <path
        d="M2 12C2 12 6 8 12 8C18 8 22 12 22 12C22 12 18 16 12 16C6 16 2 12 2 12Z"
        fill="currentColor"
        opacity="0.6"
      />
      <path
        d="M22 12C22 12 18 16 12 16C6 16 2 12 2 12C2 12 6 8 12 8C18 8 22 12 22 12Z"
        fill="currentColor"
        opacity="0.6"
      />
    </motion.svg>
  )
}

export function GrowthIndicator({ progress = 0, className = "" }: { progress?: number; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="w-full h-2 bg-gray-200 rounded-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full relative"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="absolute inset-0 bg-white opacity-30"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </motion.div>
      <motion.div
        className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
      >
        <LeafIcon className="w-2 h-2 text-white" />
      </motion.div>
    </div>
  )
}

export function BotanicalBackground({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 opacity-10"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <FlowerIcon className="w-full h-full text-green-500" />
      </motion.div>
      
      <motion.div
        className="absolute top-32 right-16 w-16 h-16 opacity-8"
        animate={{ 
          rotate: [0, -360],
          scale: [1, 0.9, 1]
        }}
        transition={{ 
          rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <LeafIcon className="w-full h-full text-blue-400" />
      </motion.div>
      
      <motion.div
        className="absolute bottom-20 left-20 w-12 h-12 opacity-6"
        animate={{ 
          rotate: [0, 180, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          rotate: { duration: 15, repeat: Infinity, ease: "linear" },
          scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <FlowerIcon className="w-full h-full text-peach-400" />
      </motion.div>
    </div>
  )
}
