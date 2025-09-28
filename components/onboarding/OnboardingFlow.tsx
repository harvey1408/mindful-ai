"use client"

import { useState } from "react"
import { WelcomeScreen } from "./WelcomeScreen"
import { SignupScreen } from "./SignupScreen"
import { ProfileSetupScreen } from "./ProfileSetupScreen"
import { ConsentScreen } from "./ConsentScreen"

export function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    { component: WelcomeScreen, title: "Welcome" },
    { component: SignupScreen, title: "Sign Up" },
    { component: ProfileSetupScreen, title: "Profile Setup" },
    { component: ConsentScreen, title: "Consent" }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    // Onboarding completed - redirect to main app
    window.location.href = "/dashboard"
  }

  const CurrentComponent = steps[currentStep].component

  return (
    <div className="min-h-screen">
      <CurrentComponent
        onNext={handleNext}
        onBack={handleBack}
        onComplete={handleComplete}
      />
      
      {/* Progress Indicator */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-2">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index <= currentStep ? "bg-blue-500" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
