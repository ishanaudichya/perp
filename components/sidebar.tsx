"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  MessageSquare, 
  Plus, 
  Settings, 
  Bot, 
  Zap, 
  Brain, 
  ChevronRight,
  ChevronDown,
  Sparkles,
  Workflow,
  Users
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Chat {
  id: string
  title: string
  timestamp: Date
}

interface SidebarProps {
  chats: Chat[]
  currentChatId?: string
  onNewChat: () => void
  onSelectChat: (id: string) => void
  selectedModel: string
  onModelChange: (model: string) => void
  reasoningMode: string
  onReasoningChange: (mode: string) => void
}

const models = [
  { id: "gpt-4o", name: "GPT-4o", description: "Most capable model" },
  { id: "gpt-4o-mini", name: "GPT-4o Mini", description: "Fast and efficient" },
  { id: "claude-3-5-sonnet", name: "Claude 3.5 Sonnet", description: "Balanced performance" },
  { id: "claude-3-haiku", name: "Claude 3 Haiku", description: "Lightning fast" },
]

const reasoningModes = [
  { id: "fast", name: "Fast", description: "Quick responses" },
  { id: "balanced", name: "Balanced", description: "Good speed and quality" },
  { id: "thorough", name: "Thorough", description: "Deep reasoning" },
]

export function Sidebar({
  chats,
  currentChatId,
  onNewChat,
  onSelectChat,
  selectedModel,
  onModelChange,
  reasoningMode,
  onReasoningChange,
}: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  const [showModels, setShowModels] = useState(false)
  const [showReasoning, setShowReasoning] = useState(false)

  return (
    <motion.div
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: isExpanded ? 280 : 60, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="flex flex-col h-full bg-card border-r border-border"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-foreground">Nexus AI</span>
          </motion.div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="ml-auto"
        >
          {isExpanded ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </Button>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <Button
          onClick={onNewChat}
          className="w-full justify-start gap-2"
          variant="default"
        >
          <Plus className="w-4 h-4" />
          {isExpanded && "New Chat"}
        </Button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex-1 overflow-hidden"
          >
            {/* Model Selection */}
            <div className="px-4 py-2">
              <Button
                variant="ghost"
                className="w-full justify-between p-2 h-auto"
                onClick={() => setShowModels(!showModels)}
              >
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4" />
                  <span className="text-sm font-medium">Model</span>
                </div>
                {showModels ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </Button>
              
              <AnimatePresence>
                {showModels && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="ml-6 mt-2 space-y-1"
                  >
                    {models.map((model) => (
                      <Button
                        key={model.id}
                        variant={selectedModel === model.id ? "secondary" : "ghost"}
                        className="w-full justify-start p-2 h-auto text-left"
                        onClick={() => onModelChange(model.id)}
                      >
                        <div>
                          <div className="text-sm font-medium">{model.name}</div>
                          <div className="text-xs text-muted-foreground">{model.description}</div>
                        </div>
                      </Button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Reasoning Mode */}
            <div className="px-4 py-2">
              <Button
                variant="ghost"
                className="w-full justify-between p-2 h-auto"
                onClick={() => setShowReasoning(!showReasoning)}
              >
                <div className="flex items-center gap-2">
                  <Brain className="w-4 h-4" />
                  <span className="text-sm font-medium">Reasoning</span>
                </div>
                {showReasoning ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </Button>
              
              <AnimatePresence>
                {showReasoning && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="ml-6 mt-2 space-y-1"
                  >
                    {reasoningModes.map((mode) => (
                      <Button
                        key={mode.id}
                        variant={reasoningMode === mode.id ? "secondary" : "ghost"}
                        className="w-full justify-start p-2 h-auto text-left"
                        onClick={() => onReasoningChange(mode.id)}
                      >
                        <div>
                          <div className="text-sm font-medium">{mode.name}</div>
                          <div className="text-xs text-muted-foreground">{mode.description}</div>
                        </div>
                      </Button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Chat History */}
            <div className="px-4 py-2">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-4 h-4" />
                <span className="text-sm font-medium">Recent Chats</span>
              </div>
              <div className="space-y-1 max-h-64 overflow-y-auto">
                {chats.map((chat) => (
                  <Button
                    key={chat.id}
                    variant={currentChatId === chat.id ? "secondary" : "ghost"}
                    className="w-full justify-start p-2 h-auto text-left"
                    onClick={() => onSelectChat(chat.id)}
                  >
                    <div className="truncate">
                      <div className="text-sm font-medium truncate">{chat.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {chat.timestamp.toLocaleDateString()}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Link href="/agents" className="flex-1">
            <Button variant="ghost" size="sm" className="w-full">
              <Workflow className="w-4 h-4" />
              {isExpanded && <span className="ml-2">Agents</span>}
            </Button>
          </Link>
          <Link href="/orchestrate" className="flex-1">
            <Button variant="ghost" size="sm" className="w-full">
              <Users className="w-4 h-4" />
              {isExpanded && <span className="ml-2">Orchestrate</span>}
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
