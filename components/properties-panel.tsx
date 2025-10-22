"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  Settings,
  Save,
  RotateCcw,
  Eye,
  EyeOff,
  Copy,
  Trash2,
  Play,
  Pause,
  Square,
  AlertCircle,
  CheckCircle,
  Info,
  HelpCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

interface PropertiesPanelProps {
  node: any
  onClose: () => void
  onUpdateNode: (node: any) => void
}

export function PropertiesPanel({ node, onClose, onUpdateNode }: PropertiesPanelProps) {
  const [properties, setProperties] = useState(node.data?.properties || {})
  const [isDirty, setIsDirty] = useState(false)
  const [activeTab, setActiveTab] = useState("general")

  useEffect(() => {
    setProperties(node.data?.properties || {})
    setIsDirty(false)
  }, [node])

  const handlePropertyChange = (key: string, value: any) => {
    setProperties(prev => ({ ...prev, [key]: value }))
    setIsDirty(true)
  }

  const handleSave = () => {
    const updatedNode = {
      ...node,
      data: {
        ...node.data,
        properties: properties,
      },
    }
    onUpdateNode(updatedNode)
    setIsDirty(false)
  }

  const handleReset = () => {
    setProperties(node.data?.properties || {})
    setIsDirty(false)
  }

  const getPropertyComponent = (key: string, value: any, type: string = "text") => {
    switch (type) {
      case "text":
        return (
          <input
            type="text"
            value={value || ""}
            onChange={(e) => handlePropertyChange(key, e.target.value)}
            className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        )
      case "textarea":
        return (
          <Textarea
            value={value || ""}
            onChange={(e) => handlePropertyChange(key, e.target.value)}
            className="w-full bg-background border border-input focus:ring-2 focus:ring-ring"
            rows={3}
          />
        )
      case "number":
        return (
          <input
            type="number"
            value={value || 0}
            onChange={(e) => handlePropertyChange(key, Number(e.target.value))}
            className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        )
      case "boolean":
        return (
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={value || false}
              onChange={(e) => handlePropertyChange(key, e.target.checked)}
              className="w-4 h-4 text-blue-600 bg-background border border-input rounded focus:ring-2 focus:ring-ring"
            />
            <span className="text-sm text-muted-foreground">
              {value ? "Enabled" : "Disabled"}
            </span>
          </div>
        )
      case "select":
        return (
          <select
            value={value || ""}
            onChange={(e) => handlePropertyChange(key, e.target.value)}
            className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Select an option</option>
            {getSelectOptions(key).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )
      case "color":
        return (
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={value || "#000000"}
              onChange={(e) => handlePropertyChange(key, e.target.value)}
              className="w-8 h-8 bg-background border border-input rounded cursor-pointer"
            />
            <input
              type="text"
              value={value || "#000000"}
              onChange={(e) => handlePropertyChange(key, e.target.value)}
              className="flex-1 px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        )
      default:
        return (
          <input
            type="text"
            value={value || ""}
            onChange={(e) => handlePropertyChange(key, e.target.value)}
            className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        )
    }
  }

  const getSelectOptions = (key: string) => {
    const optionsMap: Record<string, Array<{ value: string; label: string }>> = {
      method: [
        { value: "GET", label: "GET" },
        { value: "POST", label: "POST" },
        { value: "PUT", label: "PUT" },
        { value: "DELETE", label: "DELETE" },
        { value: "PATCH", label: "PATCH" },
      ],
      model: [
        { value: "gpt-4", label: "GPT-4" },
        { value: "gpt-3.5-turbo", label: "GPT-3.5 Turbo" },
        { value: "claude-3-sonnet", label: "Claude 3 Sonnet" },
        { value: "claude-3-haiku", label: "Claude 3 Haiku" },
      ],
      frequency: [
        { value: "once", label: "Once" },
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
        { value: "monthly", label: "Monthly" },
      ],
      authentication: [
        { value: "none", label: "None" },
        { value: "basic", label: "Basic Auth" },
        { value: "bearer", label: "Bearer Token" },
        { value: "oauth", label: "OAuth 2.0" },
      ],
    }
    return optionsMap[key] || []
  }

  const getPropertyType = (key: string, value: any) => {
    if (typeof value === "boolean") return "boolean"
    if (typeof value === "number") return "number"
    if (key.includes("password") || key.includes("secret")) return "password"
    if (key.includes("email")) return "email"
    if (key.includes("url")) return "url"
    if (key.includes("color")) return "color"
    if (key.includes("description") || key.includes("content")) return "textarea"
    if (["method", "model", "frequency", "authentication"].includes(key)) return "select"
    return "text"
  }

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "advanced", label: "Advanced", icon: Settings },
    { id: "testing", label: "Testing", icon: Play },
  ]

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed right-0 top-0 h-full w-96 bg-card border-l border-border z-50 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-muted-foreground" />
          <div>
            <h2 className="text-lg font-semibold text-foreground">Properties</h2>
            <p className="text-sm text-muted-foreground">{node.data?.label}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "secondary" : "ghost"}
            className="flex-1 justify-start gap-2 rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <AnimatePresence mode="wait">
          {activeTab === "general" && (
            <motion.div
              key="general"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* Basic Properties */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-foreground">Basic Properties</h3>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Label</label>
                  {getPropertyComponent("label", node.data?.label, "text")}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Description</label>
                  {getPropertyComponent("description", node.data?.description, "textarea")}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Color</label>
                  {getPropertyComponent("color", node.data?.color, "color")}
                </div>
              </div>

              {/* Node-specific Properties */}
              {Object.entries(properties).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </label>
                  {getPropertyComponent(key, value, getPropertyType(key, value))}
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "advanced" && (
            <motion.div
              key="advanced"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-foreground">Advanced Settings</h3>
                
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Timeout (ms)</label>
                  {getPropertyComponent("timeout", properties.timeout || 30000, "number")}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Retry Count</label>
                  {getPropertyComponent("retryCount", properties.retryCount || 3, "number")}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Enable Logging</label>
                  {getPropertyComponent("enableLogging", properties.enableLogging || false, "boolean")}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">Error Handling</label>
                  {getPropertyComponent("errorHandling", properties.errorHandling || "stop", "select")}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "testing" && (
            <motion.div
              key="testing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-foreground">Test Node</h3>
                
                <div className="bg-muted/50 border border-border rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Info className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium">Test Configuration</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Test this node with sample data to verify it works correctly.
                  </p>
                  
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-2"
                      onClick={() => console.log("Testing node:", node)}
                    >
                      <Play className="w-4 h-4" />
                      Run Test
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-2"
                      onClick={() => console.log("View logs for node:", node)}
                    >
                      <Eye className="w-4 h-4" />
                      View Logs
                    </Button>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">Last Test Result</span>
                  </div>
                  <p className="text-xs text-green-700">
                    Node executed successfully in 245ms
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2">
          <Button
            onClick={handleSave}
            disabled={!isDirty}
            className="flex-1 gap-2"
          >
            <Save className="w-4 h-4" />
            {isDirty ? "Save Changes" : "Saved"}
          </Button>
          
          <Button
            onClick={handleReset}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>
        
        {isDirty && (
          <div className="mt-2 flex items-center gap-2 text-xs text-yellow-600">
            <AlertCircle className="w-3 h-3" />
            <span>You have unsaved changes</span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
