"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Settings, Bell, Moon, Sun, Volume2, VolumeX, Smartphone, Watch } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface AppSetting {
  id: string
  title: string
  description: string
  type: "toggle" | "select" | "input" | "slider"
  value: any
  options?: string[]
  min?: number
  max?: number
  step?: number
}

const APP_SETTINGS: AppSetting[] = [
  {
    id: "theme",
    title: "Theme",
    description: "Choose your preferred color scheme",
    type: "select",
    value: "system",
    options: ["light", "dark", "system"]
  },
  {
    id: "notifications",
    title: "Push Notifications",
    description: "Receive notifications for check-ins and reminders",
    type: "toggle",
    value: true
  },
  {
    id: "sound",
    title: "Sound Effects",
    description: "Play sounds for interactions and notifications",
    type: "toggle",
    value: true
  },
  {
    id: "volume",
    title: "Notification Volume",
    description: "Adjust the volume for notifications",
    type: "slider",
    value: 70,
    min: 0,
    max: 100,
    step: 10
  },
  {
    id: "language",
    title: "Language",
    description: "Select your preferred language",
    type: "select",
    value: "en",
    options: ["en", "es", "fr", "de", "zh", "ja"]
  },
  {
    id: "timezone",
    title: "Timezone",
    description: "Set your local timezone",
    type: "select",
    value: "UTC",
    options: ["UTC", "EST", "PST", "CET", "JST"]
  }
]

export function AppSettings() {
  const [settings, setSettings] = useState<AppSetting[]>(APP_SETTINGS)
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleSettingChange = (id: string, value: any) => {
    setSettings(prev => prev.map(setting => 
      setting.id === id ? { ...setting, value } : setting
    ))
  }

  const getSettingIcon = (id: string) => {
    switch (id) {
      case "theme": return <Moon className="w-5 h-5" />
      case "notifications": return <Bell className="w-5 h-5" />
      case "sound": return <Volume2 className="w-5 h-5" />
      case "volume": return <Volume2 className="w-5 h-5" />
      case "language": return <Settings className="w-5 h-5" />
      case "timezone": return <Settings className="w-5 h-5" />
      default: return <Settings className="w-5 h-5" />
    }
  }

  const getSettingColor = (id: string) => {
    switch (id) {
      case "theme": return "text-golden-yellow bg-golden-yellow/20"
      case "notifications": return "text-sky-blue bg-sky-blue/20"
      case "sound": return "text-sage-green bg-sage-green/20"
      case "volume": return "text-sage-green bg-sage-green/20"
      case "language": return "text-peach bg-peach/20"
      case "timezone": return "text-peach bg-peach/20"
      default: return "text-muted-foreground bg-muted-foreground/20"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">App Settings</h2>
        <p className="text-muted-foreground">Customize your MindfulAI experience</p>
      </div>

      {/* Quick Settings */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-golden-yellow/10 to-sky-blue/10">
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Settings className="w-5 h-5 mr-2 text-golden-yellow" />
            Quick Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="flex flex-col items-center space-y-2 h-20"
              onClick={() => handleSettingChange("theme", "dark")}
            >
              <Moon className="w-5 h-5" />
              <span className="text-xs">Dark Mode</span>
            </Button>
            <Button
              variant="outline"
              className="flex flex-col items-center space-y-2 h-20"
              onClick={() => handleSettingChange("notifications", !settings.find(s => s.id === "notifications")?.value)}
            >
              <Bell className="w-5 h-5" />
              <span className="text-xs">Notifications</span>
            </Button>
            <Button
              variant="outline"
              className="flex flex-col items-center space-y-2 h-20"
              onClick={() => handleSettingChange("sound", !settings.find(s => s.id === "sound")?.value)}
            >
              <Volume2 className="w-5 h-5" />
              <span className="text-xs">Sound</span>
            </Button>
            <Button
              variant="outline"
              className="flex flex-col items-center space-y-2 h-20"
              onClick={() => setShowAdvanced(!showAdvanced)}
            >
              <Settings className="w-5 h-5" />
              <span className="text-xs">Advanced</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* App Settings */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">General Settings</h3>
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
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getSettingColor(setting.id)}`}>
                        {getSettingIcon(setting.id)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{setting.title}</h4>
                        <p className="text-sm text-muted-foreground">{setting.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    {setting.type === "toggle" && (
                      <button
                        onClick={() => handleSettingChange(setting.id, !setting.value)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          setting.value ? "bg-sage-green" : "bg-muted-foreground/50"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full transition-transform ${
                            setting.value ? "translate-x-6" : "translate-x-0.5"
                          }`}
                        />
                      </button>
                    )}
                    
                    {setting.type === "select" && (
                      <select
                        value={setting.value}
                        onChange={(e) => handleSettingChange(setting.id, e.target.value)}
                        className="px-3 py-1 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background text-foreground"
                      >
                        {setting.options?.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    )}
                    
                    {setting.type === "slider" && (
                      <div className="w-24">
                        <input
                          type="range"
                          min={setting.min}
                          max={setting.max}
                          step={setting.step}
                          value={setting.value}
                          onChange={(e) => handleSettingChange(setting.id, Number(e.target.value))}
                          className="w-full"
                        />
                        <div className="text-xs text-center text-muted-foreground mt-1">
                          {setting.value}%
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Advanced Settings */}
      {showAdvanced && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="space-y-4"
        >
          <h3 className="text-lg font-semibold text-foreground">Advanced Settings</h3>
          
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">API Endpoint</label>
                  <Input
                    placeholder="https://api.mindfulai.com"
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-foreground">Cache Duration (minutes)</label>
                  <Input
                    type="number"
                    placeholder="30"
                    className="mt-1"
                  />
                </div>
                
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="debug-mode"
                    className="w-4 h-4 text-primary border-border rounded focus:ring-primary/50"
                  />
                  <label htmlFor="debug-mode" className="text-sm text-foreground">
                    Enable debug mode
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Device Integration */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Device Integration</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Smartphone className="w-5 h-5 text-sky-blue" />
                <h4 className="font-semibold text-foreground">Mobile App</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Connect your mobile app for seamless sync across devices.
              </p>
              <Button variant="outline" className="w-full">
                Connect Mobile App
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <Watch className="w-5 h-5 text-sage-green" />
                <h4 className="font-semibold text-foreground">Wearable Devices</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Sync with Apple Watch, Fitbit, or other wearables for health data.
              </p>
              <Button variant="outline" className="w-full">
                Connect Wearable
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
