"use client"

import { motion } from "framer-motion"
import { Heart, Shield, Brain, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BotanicalBackground, LeafIcon, FlowerIcon } from "@/components/ui/botanical-elements"

interface WelcomeScreenProps {
  onNext: () => void
}

export function WelcomeScreen({ onNext }: WelcomeScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-br from-warm-cream via-background to-secondary/20 flex items-center justify-center p-4 relative overflow-hidden"
    >
      <BotanicalBackground />
      
      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Logo and Title */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center space-y-6"
        >
          <motion.div 
            className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-sage-green rounded-full flex items-center justify-center relative"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Brain className="w-12 h-12 text-white" />
            <motion.div
              className="absolute -top-2 -right-2"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <LeafIcon className="w-6 h-6 text-accent" />
            </motion.div>
          </motion.div>
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">MindfulAI</h1>
            <p className="text-lg text-muted-foreground">Your Personal Mental Health Companion</p>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="space-y-4"
        >
          <Card className="border-0 shadow-lg bg-background/90 backdrop-blur-sm">
            <CardContent className="p-6 space-y-6">
              <motion.div 
                className="flex items-center space-x-4"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-sky-blue to-primary rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">AI-Powered Personalization</h3>
                  <p className="text-sm text-muted-foreground">Tailored support based on your unique needs</p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-center space-x-4"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-sage-green rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Privacy First</h3>
                  <p className="text-sm text-muted-foreground">Your data is secure and confidential</p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-center space-x-4"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blush-pink to-peach rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">24/7 Support</h3>
                  <p className="text-sm text-muted-foreground">Always here when you need us</p>
                </div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center space-y-4"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={onNext}
              size="lg"
              className="w-full soft-button text-lg py-4 px-8"
            >
              <span className="flex items-center space-x-2">
                <span>Get Started</span>
                <FlowerIcon className="w-5 h-5" />
              </span>
            </Button>
          </motion.div>
          <p className="text-sm text-muted-foreground">
            Join thousands who are taking control of their mental wellness
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
