"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Plus,
  Bot,
  Zap,
  Mail,
  Database,
  FileText,
  Settings,
  Play,
  Pause,
  Trash2,
  Edit,
  Copy,
  ChevronRight,
  ChevronDown,
  Workflow,
  Sparkles,
  MessageSquare,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface Agent {
  id: string
  name: string
  description: string
  category: string
  status: "active" | "inactive" | "draft"
  lastModified: Date
  nodes?: any[]
  edges?: any[]
  icon: string
  color: string
}

interface AgentSidebarProps {
  onNewAgent: () => void
  onSelectAgent: (agent: Agent) => void
}

const premadeAgents: Agent[] = [
  {
    id: "1",
    name: "Email Assistant",
    description: "Automatically processes and responds to emails",
    category: "Communication",
    status: "active",
    lastModified: new Date(Date.now() - 3600000),
    icon: "Mail",
    color: "blue",
    nodes: [
      {
        id: "1",
        type: "custom",
        position: { x: 100, y: 100 },
        data: {
          label: "Email Trigger",
          type: "trigger",
          category: "triggers",
          icon: "Mail",
          color: "blue",
          inputs: 0,
          outputs: 1,
        },
      },
      {
        id: "2",
        type: "custom",
        position: { x: 300, y: 100 },
        data: {
          label: "AI Analysis",
          type: "action",
          category: "ai",
          icon: "Brain",
          color: "purple",
          inputs: 1,
          outputs: 1,
        },
      },
      {
        id: "3",
        type: "custom",
        position: { x: 500, y: 100 },
        data: {
          label: "Send Response",
          type: "action",
          category: "communication",
          icon: "Mail",
          color: "green",
          inputs: 1,
          outputs: 0,
        },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", type: "custom", animated: true },
      { id: "e2-3", source: "2", target: "3", type: "custom", animated: true },
    ],
  },
  {
    id: "2",
    name: "Advanced Data Pipeline",
    description: "Complex data processing with AI analysis and reporting",
    category: "Analytics",
    status: "active",
    lastModified: new Date(Date.now() - 7200000),
    icon: "Database",
    color: "green",
    nodes: [
      {
        id: "1",
        type: "custom",
        position: { x: 50, y: 50 },
        data: {
          label: "Webhook Trigger",
          type: "trigger",
          category: "triggers",
          icon: "Webhook",
          color: "blue",
          inputs: 0,
          outputs: 1,
        },
      },
      {
        id: "2",
        type: "custom",
        position: { x: 250, y: 50 },
        data: {
          label: "Data Validation",
          type: "action",
          category: "data",
          icon: "Shield",
          color: "orange",
          inputs: 1,
          outputs: 2,
        },
      },
      {
        id: "3",
        type: "custom",
        position: { x: 450, y: 50 },
        data: {
          label: "AI Analysis",
          type: "action",
          category: "ai",
          icon: "Brain",
          color: "purple",
          inputs: 1,
          outputs: 1,
        },
      },
      {
        id: "4",
        type: "custom",
        position: { x: 250, y: 200 },
        data: {
          label: "Database Store",
          type: "action",
          category: "data",
          icon: "Database",
          color: "green",
          inputs: 1,
          outputs: 0,
        },
      },
      {
        id: "5",
        type: "custom",
        position: { x: 450, y: 200 },
        data: {
          label: "Generate Report",
          type: "action",
          category: "ai",
          icon: "FileText",
          color: "purple",
          inputs: 1,
          outputs: 1,
        },
      },
      {
        id: "6",
        type: "custom",
        position: { x: 650, y: 125 },
        data: {
          label: "Send Notification",
          type: "action",
          category: "communication",
          icon: "Bell",
          color: "green",
          inputs: 1,
          outputs: 0,
        },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", type: "custom", animated: true },
      { id: "e2-3", source: "2", target: "3", type: "custom", animated: true },
      { id: "e2-4", source: "2", target: "4", type: "custom", animated: true },
      { id: "e3-5", source: "3", target: "5", type: "custom", animated: true },
      { id: "e5-6", source: "5", target: "6", type: "custom", animated: true },
    ],
  },
  {
    id: "3",
    name: "Content Generation Pipeline",
    description: "Multi-step content creation with AI and human review",
    category: "Content",
    status: "active",
    lastModified: new Date(Date.now() - 86400000),
    icon: "FileText",
    color: "purple",
    nodes: [
      {
        id: "1",
        type: "custom",
        position: { x: 50, y: 100 },
        data: {
          label: "Schedule Trigger",
          type: "trigger",
          category: "triggers",
          icon: "Clock",
          color: "blue",
          inputs: 0,
          outputs: 1,
        },
      },
      {
        id: "2",
        type: "custom",
        position: { x: 250, y: 100 },
        data: {
          label: "Content Research",
          inputs: 1,
          outputs: 2,
          type: "action",
          category: "ai",
          icon: "Search",
          color: "purple",
        },
      },
      {
        id: "3",
        type: "custom",
        position: { x: 450, y: 50 },
        data: {
          label: "Generate Content",
          inputs: 1,
          outputs: 1,
          type: "action",
          category: "ai",
          icon: "Brain",
          color: "purple",
        },
      },
      {
        id: "4",
        type: "custom",
        position: { x: 450, y: 150 },
        data: {
          label: "Image Generation",
          inputs: 1,
          outputs: 1,
          type: "action",
          category: "ai",
          icon: "Image",
          color: "purple",
        },
      },
      {
        id: "5",
        type: "custom",
        position: { x: 650, y: 100 },
        data: {
          label: "Quality Check",
          inputs: 2,
          outputs: 1,
          type: "action",
          category: "ai",
          icon: "Shield",
          color: "orange",
        },
      },
      {
        id: "6",
        type: "custom",
        position: { x: 850, y: 100 },
        data: {
          label: "Publish Content",
          inputs: 1,
          outputs: 0,
          type: "action",
          category: "communication",
          icon: "Globe",
          color: "green",
        },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", type: "custom", animated: true },
      { id: "e2-3", source: "2", target: "3", type: "custom", animated: true },
      { id: "e2-4", source: "2", target: "4", type: "custom", animated: true },
      { id: "e3-5", source: "3", target: "5", type: "custom", animated: true },
      { id: "e4-5", source: "4", target: "5", type: "custom", animated: true },
      { id: "e5-6", source: "5", target: "6", type: "custom", animated: true },
    ],
  },
  {
    id: "4",
    name: "Customer Support Automation",
    description: "Intelligent customer service with escalation and analytics",
    category: "Support",
    status: "active",
    lastModified: new Date(Date.now() - 172800000),
    icon: "Bot",
    color: "yellow",
    nodes: [
      {
        id: "1",
        type: "custom",
        position: { x: 50, y: 100 },
        data: {
          label: "Chat Trigger",
          inputs: 0,
          outputs: 1,
          type: "trigger",
          category: "triggers",
          icon: "MessageSquare",
          color: "blue",
        },
      },
      {
        id: "2",
        type: "custom",
        position: { x: 250, y: 100 },
        data: {
          label: "Intent Analysis",
          inputs: 1,
          outputs: 2,
          type: "action",
          category: "ai",
          icon: "Brain",
          color: "purple",
        },
      },
      {
        id: "3",
        type: "custom",
        position: { x: 450, y: 50 },
        data: {
          label: "Auto Response",
          inputs: 1,
          outputs: 1,
          type: "action",
          category: "ai",
          icon: "Bot",
          color: "purple",
        },
      },
      {
        id: "4",
        type: "custom",
        position: { x: 450, y: 150 },
        data: {
          label: "Human Escalation",
          inputs: 1,
          outputs: 1,
          type: "action",
          category: "communication",
          icon: "Users",
          color: "green",
        },
      },
      {
        id: "5",
        type: "custom",
        position: { x: 650, y: 100 },
        data: {
          label: "Analytics",
          inputs: 2,
          outputs: 0,
          type: "action",
          category: "data",
          icon: "BarChart3",
          color: "orange",
        },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", type: "custom", animated: true },
      { id: "e2-3", source: "2", target: "3", type: "custom", animated: true },
      { id: "e2-4", source: "2", target: "4", type: "custom", animated: true },
      { id: "e3-5", source: "3", target: "5", type: "custom", animated: true },
      { id: "e4-5", source: "4", target: "5", type: "custom", animated: true },
    ],
  },
  {
    id: "5",
    name: "E-commerce Integration",
    description: "Complete e-commerce workflow with payments and notifications",
    category: "Integration",
    status: "active",
    lastModified: new Date(Date.now() - 259200000),
    icon: "Zap",
    color: "red",
    nodes: [
      {
        id: "1",
        type: "custom",
        position: { x: 50, y: 100 },
        data: {
          label: "Order Trigger",
          inputs: 0,
          outputs: 2,
          type: "trigger",
          category: "triggers",
          icon: "Package",
          color: "blue",
        },
      },
      {
        id: "2",
        type: "custom",
        position: { x: 250, y: 50 },
        data: {
          label: "Payment Processing",
          inputs: 1,
          outputs: 1,
          type: "action",
          category: "security",
          icon: "CreditCard",
          color: "red",
        },
      },
      {
        id: "3",
        type: "custom",
        position: { x: 250, y: 150 },
        data: {
          label: "Inventory Check",
          inputs: 1,
          outputs: 1,
          type: "action",
          category: "data",
          icon: "Database",
          color: "orange",
        },
      },
      {
        id: "4",
        type: "custom",
        position: { x: 450, y: 100 },
        data: {
          label: "Order Confirmation",
          inputs: 2,
          outputs: 1,
          type: "action",
          category: "communication",
          icon: "Mail",
          color: "green",
        },
      },
      {
        id: "5",
        type: "custom",
        position: { x: 650, y: 100 },
        data: {
          label: "Shipping Notification",
          inputs: 1,
          outputs: 0,
          type: "action",
          category: "communication",
          icon: "Truck",
          color: "green",
        },
      },
    ],
    edges: [
      { id: "e1-2", source: "1", target: "2", type: "custom", animated: true },
      { id: "e1-3", source: "1", target: "3", type: "custom", animated: true },
      { id: "e2-4", source: "2", target: "4", type: "custom", animated: true },
      { id: "e3-4", source: "3", target: "4", type: "custom", animated: true },
      { id: "e4-5", source: "4", target: "5", type: "custom", animated: true },
    ],
  },
]

const categories = [
  { name: "All", count: premadeAgents.length },
  { name: "Communication", count: 1 },
  { name: "Analytics", count: 1 },
  { name: "Content", count: 1 },
  { name: "Support", count: 1 },
  { name: "Integration", count: 1 },
]

export function AgentSidebar({ onNewAgent, onSelectAgent }: AgentSidebarProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [expandedAgent, setExpandedAgent] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredAgents = premadeAgents.filter((agent) => {
    const matchesCategory = selectedCategory === "All" || agent.category === selectedCategory
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-green-500"
      case "inactive": return "text-red-500"
      case "draft": return "text-yellow-500"
      default: return "text-muted-foreground"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": return <Play className="w-3 h-3" />
      case "inactive": return <Pause className="w-3 h-3" />
      case "draft": return <Edit className="w-3 h-3" />
      default: return null
    }
  }

  return (
    <motion.div
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: 320, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="flex flex-col h-full bg-card border-r border-border"
    >
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Workflow className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-foreground">Agent Builder</span>
        </div>
        
        <Button
          onClick={onNewAgent}
          className="w-full justify-start gap-2"
          variant="default"
        >
          <Plus className="w-4 h-4" />
          New Agent
        </Button>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-border">
        <input
          type="text"
          placeholder="Search agents..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Categories */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-medium text-foreground">Categories</span>
        </div>
        <div className="space-y-1">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant={selectedCategory === category.name ? "secondary" : "ghost"}
              className="w-full justify-between p-2 h-auto"
              onClick={() => setSelectedCategory(category.name)}
            >
              <span className="text-sm">{category.name}</span>
              <span className="text-xs text-muted-foreground">{category.count}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Agents List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          {filteredAgents.map((agent) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-background border border-border rounded-lg p-3 hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => onSelectAgent(agent)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center bg-${agent.color}-100`}>
                    {agent.icon === "Mail" && <Mail className="w-3 h-3 text-blue-600" />}
                    {agent.icon === "Database" && <Database className="w-3 h-3 text-green-600" />}
                    {agent.icon === "FileText" && <FileText className="w-3 h-3 text-purple-600" />}
                    {agent.icon === "Bot" && <Bot className="w-3 h-3 text-yellow-600" />}
                    {agent.icon === "Zap" && <Zap className="w-3 h-3 text-red-600" />}
                  </div>
                  <div>
                    <h3 className="font-medium text-sm text-foreground">{agent.name}</h3>
                    <p className="text-xs text-muted-foreground">{agent.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <div className={cn("flex items-center gap-1", getStatusColor(agent.status))}>
                    {getStatusIcon(agent.status)}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      setExpandedAgent(expandedAgent === agent.id ? null : agent.id)
                    }}
                  >
                    {expandedAgent === agent.id ? (
                      <ChevronDown className="w-3 h-3" />
                    ) : (
                      <ChevronRight className="w-3 h-3" />
                    )}
                  </Button>
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground mb-2">{agent.description}</p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Modified {agent.lastModified.toLocaleDateString()}</span>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Copy className="w-3 h-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Edit className="w-3 h-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              <AnimatePresence>
                {expandedAgent === agent.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 pt-3 border-t border-border"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Status</span>
                        <span className={cn("text-xs font-medium", getStatusColor(agent.status))}>
                          {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Nodes</span>
                        <span className="text-xs font-medium">5</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Last Run</span>
                        <span className="text-xs font-medium">2 hours ago</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-2 mb-3">
          <Link href="/" className="flex-1">
            <Button variant="ghost" size="sm" className="w-full">
              <MessageSquare className="w-4 h-4" />
              <span className="ml-2">Chats</span>
            </Button>
          </Link>
          <Link href="/orchestrate" className="flex-1">
            <Button variant="ghost" size="sm" className="w-full">
              <Users className="w-4 h-4" />
              <span className="ml-2">Orchestrate</span>
            </Button>
          </Link>
        </div>
        <div className="text-xs text-muted-foreground text-center">
          {filteredAgents.length} agents found
        </div>
      </div>
    </motion.div>
  )
}
