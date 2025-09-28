"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Phone, ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface SignupScreenProps {
  onBack: () => void
  onNext: () => void
}

export function SignupScreen({ onBack, onNext }: SignupScreenProps) {
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [signupMethod, setSignupMethod] = useState<"email" | "phone">("email")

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
            <CardTitle className="text-2xl font-bold text-foreground">Create Account</CardTitle>
            <p className="text-muted-foreground">Choose how you'd like to sign up</p>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Signup Method Selection */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={signupMethod === "email" ? "default" : "outline"}
                onClick={() => setSignupMethod("email")}
                className="flex items-center space-x-2"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </Button>
              <Button
                variant={signupMethod === "phone" ? "default" : "outline"}
                onClick={() => setSignupMethod("phone")}
                className="flex items-center space-x-2"
              >
                <Phone className="w-4 h-4" />
                <span>Phone</span>
              </Button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {signupMethod === "email" ? (
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full"
                  />
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-sage-green to-sky-blue hover:from-sage-green/90 hover:to-sky-blue/90 text-white font-semibold py-3 rounded-xl"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            </form>

            {/* Privacy Notice */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xs text-muted-foreground text-center"
            >
              By continuing, you agree to our{" "}
              <a href="#" className="text-sky-blue hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-sky-blue hover:underline">
                Privacy Policy
              </a>
            </motion.p>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
