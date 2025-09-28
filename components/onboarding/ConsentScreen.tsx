"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Shield, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ConsentScreenProps {
  onBack: () => void
  onComplete: () => void
}

export function ConsentScreen({ onBack, onComplete }: ConsentScreenProps) {
  const [consents, setConsents] = useState({
    dataUsage: false,
    aiPersonalization: false,
    notifications: false,
    analytics: false
  })

  const handleConsentChange = (key: keyof typeof consents) => {
    setConsents(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const allRequiredConsents = consents.dataUsage && consents.aiPersonalization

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
            <div className="w-16 h-16 mx-auto bg-sage-green/20 rounded-full flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-sage-green" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">Privacy & Consent</CardTitle>
            <p className="text-muted-foreground">Your privacy and control matter to us</p>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="space-y-4">
              {/* Required Consents */}
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">Required for AI Personalization</h3>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:border-sky-blue/50 transition-colors"
                >
                  <button
                    onClick={() => handleConsentChange("dataUsage")}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      consents.dataUsage
                        ? "bg-sky-blue border-sky-blue"
                        : "border-border hover:border-sky-blue/50"
                    }`}
                  >
                    {consents.dataUsage && <CheckCircle className="w-3 h-3 text-white" />}
                  </button>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Data Usage for AI Training</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Allow anonymized data to improve AI responses and personalization
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:border-sky-blue/50 transition-colors"
                >
                  <button
                    onClick={() => handleConsentChange("aiPersonalization")}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      consents.aiPersonalization
                        ? "bg-sky-blue border-sky-blue"
                        : "border-border hover:border-sky-blue/50"
                    }`}
                  >
                    {consents.aiPersonalization && <CheckCircle className="w-3 h-3 text-white" />}
                  </button>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">AI Personalization</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Enable AI to learn from your interactions to provide better support
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Optional Consents */}
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">Optional Features</h3>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:border-sage-green/50 transition-colors"
                >
                  <button
                    onClick={() => handleConsentChange("notifications")}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      consents.notifications
                        ? "bg-sage-green border-sage-green"
                        : "border-border hover:border-sage-green/50"
                    }`}
                  >
                    {consents.notifications && <CheckCircle className="w-3 h-3 text-white" />}
                  </button>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Proactive Notifications</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Receive gentle reminders for check-ins and wellness activities
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:border-sage-green/50 transition-colors"
                >
                  <button
                    onClick={() => handleConsentChange("analytics")}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      consents.analytics
                        ? "bg-sage-green border-sage-green"
                        : "border-border hover:border-sage-green/50"
                    }`}
                  >
                    {consents.analytics && <CheckCircle className="w-3 h-3 text-white" />}
                  </button>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Usage Analytics</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Help us improve the app with anonymous usage data
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-3"
            >
              <Button
                onClick={onComplete}
                size="lg"
                className="w-full bg-gradient-to-r from-sage-green to-sky-blue hover:from-sage-green/90 hover:to-sky-blue/90 text-white font-semibold py-3 rounded-xl"
                disabled={!allRequiredConsents}
              >
                Complete Setup
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              
              <p className="text-xs text-muted-foreground text-center">
                You can change these settings anytime in your profile
              </p>
            </motion.div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
