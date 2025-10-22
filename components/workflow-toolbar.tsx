"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Save,
  Play,
  Pause,
  Settings,
  Download,
  Upload,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Grid,
  Layers,
  MoreHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface WorkflowToolbarProps {
  workflowName: string
  onNameChange: (name: string) => void
  onSave: () => void
  onRun: () => void
  onToggleNodeLibrary: () => void
}

export function WorkflowToolbar({
  workflowName,
  onNameChange,
  onSave,
  onRun,
  onToggleNodeLibrary,
}: WorkflowToolbarProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [isRunning, setIsRunning] = useState(false)

  const handleRun = () => {
    setIsRunning(true)
    onRun()
    setTimeout(() => setIsRunning(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between p-4 bg-card border-b border-border"
    >
      {/* Left Section - Workflow Info */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Layers className="w-4 h-4 text-white" />
          </div>
          <div>
            {isEditing ? (
              <input
                type="text"
                value={workflowName}
                onChange={(e) => onNameChange(e.target.value)}
                onBlur={() => setIsEditing(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setIsEditing(false)
                }}
                className="text-lg font-semibold bg-transparent border-none outline-none text-foreground"
                autoFocus
              />
            ) : (
              <h1
                className="text-lg font-semibold text-foreground cursor-pointer hover:text-muted-foreground transition-colors"
                onClick={() => setIsEditing(true)}
              >
                {workflowName}
              </h1>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>Ready to run</span>
            </div>
          </div>
        </div>
      </div>

      {/* Center Section - Main Actions */}
      <div className="flex items-center gap-2">
        <Button
          onClick={onSave}
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <Save className="w-4 h-4" />
          Save
        </Button>
        
        <Button
          onClick={handleRun}
          variant="default"
          size="sm"
          className="gap-2"
          disabled={isRunning}
        >
          {isRunning ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          {isRunning ? "Running..." : "Run"}
        </Button>

        <Button
          onClick={onToggleNodeLibrary}
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <Grid className="w-4 h-4" />
          Add Nodes
        </Button>
      </div>

      {/* Right Section - Tools */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 border border-border rounded-md">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Undo className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Redo className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-1 border border-border rounded-md">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-xs text-muted-foreground px-2">100%</span>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Download className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Upload className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Settings className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
