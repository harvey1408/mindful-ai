"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Shield, Eye, Download, Trash2, CheckCircle, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface PrivacySetting {
  id: string
  title: string
  description: string
  enabled: boolean
  required?: boolean
  category: "data" | "ai" | "notifications" | "analytics"
}

const PRIVACY_SETTINGS: PrivacySetting[] = [
  {
    id: "data-usage",
    title: "Data Usage for AI Training",
    description: "Allow anonymized data to improve AI responses and personalization",
    enabled: true,
    required: true,
    category: "data"
  },
  {
    id: "ai-personalization",
    title: "AI Personalization",
    description: "Enable AI to learn from your interactions to provide better support",
    enabled: true,
    required: true,
    category: "ai"
  },
  {
    id: "notifications",
    title: "Proactive Notifications",
    description: "Receive gentle reminders for check-ins and wellness activities",
    enabled: true,
    category: "notifications"
  },
  {
    id: "analytics",
    title: "Usage Analytics",
    description: "Help us improve the app with anonymous usage data",
    enabled: false,
    category: "analytics"
  },
  {
    id: "location-tracking",
    title: "Location-based Features",
    description: "Enable location-based wellness recommendations and weather-aware mood tracking",
    enabled: false,
    category: "data"
  },
  {
    id: "biometric-data",
    title: "Biometric Data Collection",
    description: "Collect heart rate and sleep data from connected devices for mood correlation",
    enabled: false,
    category: "data"
  }
]

export function PrivacySettings() {
  const [settings, setSettings] = useState<PrivacySetting[]>(PRIVACY_SETTINGS)
  const [showDataExport, setShowDataExport] = useState(false)
  const [showDeleteAccount, setShowDeleteAccount] = useState(false)

  const handleSettingToggle = (id: string) => {
    setSettings(prev => prev.map(setting => 
      setting.id === id && !setting.required
        ? { ...setting, enabled: !setting.enabled }
        : setting
    ))
  }

  const handleExportData = () => {
    // In a real app, this would trigger data export
    alert("Your data export has been initiated. You'll receive an email when it's ready.")
    setShowDataExport(false)
  }

  const handleDeleteAccount = () => {
    // In a real app, this would trigger account deletion
    alert("Account deletion initiated. This action cannot be undone.")
    setShowDeleteAccount(false)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "data": return <Shield className="w-5 h-5" />
      case "ai": return <CheckCircle className="w-5 h-5" />
      case "notifications": return <Eye className="w-5 h-5" />
      case "analytics": return <AlertTriangle className="w-5 h-5" />
      default: return <Shield className="w-5 h-5" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "data": return "text-sky-blue bg-sky-blue/20"
      case "ai": return "text-sage-green bg-sage-green/20"
      case "notifications": return "text-blush-pink bg-blush-pink/20"
      case "analytics": return "text-peach bg-peach/20"
      default: return "text-muted-foreground bg-muted-foreground/20"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">Privacy & Data</h2>
        <p className="text-muted-foreground">Control how your data is used and protected</p>
      </div>

      {/* Privacy Overview */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-sage-green/10 to-sky-blue/10">
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Shield className="w-5 h-5 mr-2 text-sage-green" />
            Your Privacy is Protected
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-sage-green">256-bit</div>
              <div className="text-sm text-muted-foreground">Encryption</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-sky-blue">HIPAA</div>
              <div className="text-sm text-muted-foreground">Compliant</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blush-pink">Zero</div>
              <div className="text-sm text-muted-foreground">Data Sharing</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Settings */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Privacy Settings</h3>
        {settings.map((setting) => (
          <motion.div
            key={setting.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getCategoryColor(setting.category)}`}>
                        {getCategoryIcon(setting.category)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{setting.title}</h4>
                        {setting.required && (
                          <span className="text-xs bg-blush-pink/20 text-blush-pink px-2 py-1 rounded">
                            Required
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{setting.description}</p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleSettingToggle(setting.id)}
                      disabled={setting.required}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        setting.enabled
                          ? "bg-sage-green"
                          : "bg-muted-foreground/30"
                      } ${setting.required ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      <div
                        className={`w-5 h-5 bg-background rounded-full transition-transform ${
                          setting.enabled ? "translate-x-6" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Data Management */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Data Management</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Download className="w-5 h-5 text-sky-blue" />
                <h4 className="font-semibold text-foreground">Export Your Data</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Download a copy of all your data including mood entries, goals, and chat history.
              </p>
              <Button
                variant="outline"
                onClick={() => setShowDataExport(true)}
                className="w-full"
              >
                Request Data Export
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Trash2 className="w-5 h-5 text-blush-pink" />
                <h4 className="font-semibold text-foreground">Delete Account</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Permanently delete your account and all associated data. This action cannot be undone.
              </p>
              <Button
                variant="outline"
                onClick={() => setShowDeleteAccount(true)}
                className="w-full text-blush-pink border-blush-pink/20 hover:bg-blush-pink/10"
              >
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Data Export Modal */}
      {showDataExport && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowDataExport(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background rounded-lg p-6 max-w-md w-full border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4 text-foreground">Export Your Data</h3>
            <p className="text-muted-foreground mb-6">
              We'll prepare a complete copy of your data and send it to your registered email address within 24 hours.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowDataExport(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleExportData}
                className="flex-1 bg-sage-green hover:bg-sage-green/90"
              >
                Export Data
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Delete Account Modal */}
      {showDeleteAccount && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowDeleteAccount(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background rounded-lg p-6 max-w-md w-full border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-blush-pink" />
              <h3 className="text-lg font-semibold text-blush-pink">Delete Account</h3>
            </div>
            <p className="text-muted-foreground mb-6">
              This will permanently delete your account and all associated data. This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowDeleteAccount(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleDeleteAccount}
                className="flex-1 bg-blush-pink hover:bg-blush-pink/90"
              >
                Delete Account
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
