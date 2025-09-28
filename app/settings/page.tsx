"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Settings, Shield, User, Bell } from "lucide-react"
import { PrivacySettings } from "@/components/settings/PrivacySettings"
import { AppSettings } from "@/components/settings/AppSettings"
import { Button } from "@/components/ui/button"

type SettingsTab = "app" | "privacy" | "profile"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("app")

  const tabs = [
    { id: "app" as SettingsTab, label: "App Settings", icon: Settings },
    { id: "privacy" as SettingsTab, label: "Privacy & Data", icon: Shield },
    { id: "profile" as SettingsTab, label: "Profile", icon: User }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case "app":
        return <AppSettings />
      case "privacy":
        return <PrivacySettings />
      case "profile":
        return <ProfileSettings />
      default:
        return <AppSettings />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-blue/10 to-sage-green/10">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50"
      >
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-3 mb-4">
            <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Settings</h1>
              <p className="text-muted-foreground">Customize your MindfulAI experience</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-muted p-1 rounded-lg">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab(tab.id)}
                className="flex-1 flex items-center space-x-2"
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </motion.header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </main>
    </div>
  )
}

function ProfileSettings() {
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john@example.com",
    age: 28,
    gender: "male",
    goals: ["Reduce anxiety", "Build resilience", "Improve sleep"]
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">Profile Settings</h2>
        <p className="text-muted-foreground">Manage your personal information and preferences</p>
      </div>

      {/* Profile Overview */}
      <div className="bg-background rounded-lg p-6 shadow-sm border border-border">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-sky-blue to-sage-green rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-white">
              {profile.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">{profile.name}</h3>
            <p className="text-muted-foreground">{profile.email}</p>
            <p className="text-sm text-muted-foreground">
              {profile.age} years old • {profile.gender}
            </p>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground">Full Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
              className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 mt-1 bg-background text-foreground"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium text-foreground">Email</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
              className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 mt-1 bg-background text-foreground"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium text-foreground">Age</label>
            <input
              type="number"
              value={profile.age}
              onChange={(e) => setProfile(prev => ({ ...prev, age: Number(e.target.value) }))}
              className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 mt-1 bg-background text-foreground"
            />
          </div>
          
          <div>
            <label className="text-sm font-medium text-foreground">Gender</label>
            <select
              value={profile.gender}
              onChange={(e) => setProfile(prev => ({ ...prev, gender: e.target.value }))}
              className="w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 mt-1 bg-background text-foreground"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="non-binary">Non-binary</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mental Health Goals */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Mental Health Goals</h3>
        <div className="flex flex-wrap gap-2">
          {profile.goals.map((goal, index) => (
            <span
              key={index}
              className="bg-sky-blue/20 text-sky-blue px-3 py-1 rounded-full text-sm border border-sky-blue/30"
            >
              {goal}
            </span>
          ))}
        </div>
        <Button variant="outline" size="sm">
          Edit Goals
        </Button>
      </div>

      {/* Save Changes */}
      <div className="flex justify-end">
        <Button className="bg-sage-green hover:bg-sage-green/90">
          Save Changes
        </Button>
      </div>
    </div>
  )
}
