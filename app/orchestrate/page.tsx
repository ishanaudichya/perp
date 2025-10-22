"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Users,
  Play,
  Pause,
  Square,
  RotateCcw,
  Settings,
  BarChart3,
  Activity,
  Zap,
  Globe,
  Shield,
  Clock,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Bot,
  Database,
  Server,
  Cloud,
  MessageSquare,
  Mail,
  Bell,
  FileText,
  Image,
  Video,
  Music,
  Code,
  Brain,
  Settings as SettingsIcon,
  Shield as ShieldIcon,
  Globe as GlobeIcon,
  Smartphone,
  Monitor,
  Lock,
  Key,
  BarChart3 as BarChart3Icon,
  TrendingUp as TrendingUpIcon,
  AlertCircle as AlertCircleIcon,
  CheckCircle as CheckCircleIcon,
  XCircle as XCircleIcon,
  Play as PlayIcon,
  Pause as PauseIcon,
  Square as SquareIcon,
  RotateCcw as RotateCcwIcon,
  Settings as SettingsIcon2,
  BarChart3 as BarChart3Icon2,
  Activity as ActivityIcon,
  Zap as ZapIcon,
  Globe as GlobeIcon2,
  Shield as ShieldIcon2,
  Clock as ClockIcon,
  TrendingUp as TrendingUpIcon2,
  AlertCircle as AlertCircleIcon2,
  CheckCircle as CheckCircleIcon2,
  XCircle as XCircleIcon2,
  Plus as PlusIcon,
  Search as SearchIcon,
  Filter as FilterIcon,
  MoreHorizontal as MoreHorizontalIcon,
  ArrowRight as ArrowRightIcon,
  ArrowLeft as ArrowLeftIcon,
  ArrowUp as ArrowUpIcon,
  ArrowDown as ArrowDownIcon,
  Bot as BotIcon,
  Database as DatabaseIcon,
  Server as ServerIcon,
  Cloud as CloudIcon,
  MessageSquare as MessageSquareIcon,
  Mail as MailIcon,
  Bell as BellIcon,
  FileText as FileTextIcon,
  Image as ImageIcon,
  Video as VideoIcon,
  Music as MusicIcon,
  Code as CodeIcon,
  Brain as BrainIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface Agent {
  id: string
  name: string
  status: "running" | "stopped" | "error" | "pending"
  lastRun: Date
  nextRun?: Date
  executions: number
  successRate: number
  avgExecutionTime: number
  category: string
  description: string
  nodes: number
  connections: number
}

interface Execution {
  id: string
  agentId: string
  agentName: string
  status: "running" | "completed" | "failed" | "cancelled"
  startTime: Date
  endTime?: Date
  duration?: number
  inputData: any
  outputData?: any
  error?: string
}

const mockAgents: Agent[] = [
  {
    id: "1",
    name: "Email Assistant",
    status: "running",
    lastRun: new Date(Date.now() - 300000),
    nextRun: new Date(Date.now() + 3600000),
    executions: 1247,
    successRate: 98.5,
    avgExecutionTime: 2.3,
    category: "Communication",
    description: "Automatically processes and responds to emails",
    nodes: 3,
    connections: 2,
  },
  {
    id: "2",
    name: "Data Pipeline",
    status: "stopped",
    lastRun: new Date(Date.now() - 1800000),
    executions: 892,
    successRate: 95.2,
    avgExecutionTime: 15.7,
    category: "Analytics",
    description: "Processes and analyzes data streams",
    nodes: 6,
    connections: 8,
  },
  {
    id: "3",
    name: "Content Generator",
    status: "error",
    lastRun: new Date(Date.now() - 600000),
    executions: 456,
    successRate: 87.3,
    avgExecutionTime: 8.9,
    category: "Content",
    description: "Generates content for social media and blogs",
    nodes: 6,
    connections: 5,
  },
  {
    id: "4",
    name: "Customer Support Bot",
    status: "running",
    lastRun: new Date(Date.now() - 120000),
    nextRun: new Date(Date.now() + 300000),
    executions: 2156,
    successRate: 96.8,
    avgExecutionTime: 1.2,
    category: "Support",
    description: "Handles customer inquiries and tickets",
    nodes: 5,
    connections: 4,
  },
  {
    id: "5",
    name: "E-commerce Integration",
    status: "pending",
    lastRun: new Date(Date.now() - 3600000),
    executions: 678,
    successRate: 92.1,
    avgExecutionTime: 12.4,
    category: "Integration",
    description: "Manages e-commerce workflows",
    nodes: 5,
    connections: 6,
  },
]

const mockExecutions: Execution[] = [
  {
    id: "exec-1",
    agentId: "1",
    agentName: "Email Assistant",
    status: "completed",
    startTime: new Date(Date.now() - 300000),
    endTime: new Date(Date.now() - 250000),
    duration: 50,
    inputData: { email: "customer@example.com", subject: "Support Request" },
    outputData: { response: "Thank you for contacting us..." },
  },
  {
    id: "exec-2",
    agentId: "2",
    agentName: "Data Pipeline",
    status: "running",
    startTime: new Date(Date.now() - 120000),
    inputData: { dataSource: "api", records: 1500 },
  },
  {
    id: "exec-3",
    agentId: "3",
    agentName: "Content Generator",
    status: "failed",
    startTime: new Date(Date.now() - 600000),
    endTime: new Date(Date.now() - 580000),
    duration: 20,
    inputData: { topic: "AI Trends", platform: "blog" },
    error: "API rate limit exceeded",
  },
]

export default function OrchestratePage() {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null)
  const [view, setView] = useState<"agents" | "executions" | "analytics">("agents")
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredAgents = mockAgents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || agent.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running": return "text-green-500"
      case "stopped": return "text-gray-500"
      case "error": return "text-red-500"
      case "pending": return "text-yellow-500"
      default: return "text-gray-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "running": return <PlayIcon className="w-4 h-4" />
      case "stopped": return <SquareIcon className="w-4 h-4" />
      case "error": return <XCircleIcon className="w-4 h-4" />
      case "pending": return <Clock className="w-4 h-4" />
      default: return <SquareIcon className="w-4 h-4" />
    }
  }

  const getExecutionStatusColor = (status: string) => {
    switch (status) {
      case "running": return "text-blue-500"
      case "completed": return "text-green-500"
      case "failed": return "text-red-500"
      case "cancelled": return "text-gray-500"
      default: return "text-gray-500"
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 320, opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="flex flex-col h-full bg-card border-r border-border"
      >
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-foreground">Agent Orchestrator</span>
          </div>
          
          <div className="flex gap-2">
            <Link href="/" className="flex-1">
              <Button variant="outline" size="sm" className="w-full">
                <MessageSquare className="w-4 h-4 mr-2" />
                Chats
              </Button>
            </Link>
            <Link href="/agents" className="flex-1">
              <Button variant="outline" size="sm" className="w-full">
                <Bot className="w-4 h-4 mr-2" />
                Agents
              </Button>
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4 border-b border-border">
          <div className="space-y-1">
            {[
              { id: "agents", label: "Agents", icon: Bot, count: mockAgents.length },
              { id: "executions", label: "Executions", icon: Activity, count: mockExecutions.length },
              { id: "analytics", label: "Analytics", icon: BarChart3, count: null },
            ].map((item) => (
              <Button
                key={item.id}
                variant={view === item.id ? "secondary" : "ghost"}
                className="w-full justify-start p-2 h-auto"
                onClick={() => setView(item.id as any)}
              >
                <item.icon className="w-4 h-4 mr-2" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.count !== null && (
                  <span className="text-xs text-muted-foreground">{item.count}</span>
                )}
              </Button>
            ))}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="p-4 border-b border-border">
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search agents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Status</option>
              <option value="running">Running</option>
              <option value="stopped">Stopped</option>
              <option value="error">Error</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        {/* Agent List */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {filteredAgents.map((agent) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "bg-background border border-border rounded-lg p-3 cursor-pointer transition-colors",
                  selectedAgent?.id === agent.id ? "ring-2 ring-blue-500" : "hover:bg-muted/50"
                )}
                onClick={() => setSelectedAgent(agent)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-6 h-6 rounded-md flex items-center justify-center", getStatusColor(agent.status))}>
                      {getStatusIcon(agent.status)}
                    </div>
                    <div>
                      <h3 className="font-medium text-sm text-foreground">{agent.name}</h3>
                      <p className="text-xs text-muted-foreground">{agent.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className={cn("text-xs font-medium", getStatusColor(agent.status))}>
                      {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                    </span>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground mb-2">{agent.description}</p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{agent.executions} runs</span>
                  <span>{agent.successRate}% success</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {selectedAgent ? (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 p-6"
          >
            {/* Agent Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground">{selectedAgent.name}</h1>
                <p className="text-muted-foreground">{selectedAgent.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={selectedAgent.status === "running" ? "destructive" : "default"}
                  size="sm"
                >
                  {selectedAgent.status === "running" ? (
                    <>
                      <Pause className="w-4 h-4 mr-2" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Start
                    </>
                  )}
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium text-foreground">Executions</span>
                </div>
                <div className="text-2xl font-bold text-foreground">{selectedAgent.executions.toLocaleString()}</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-foreground">Success Rate</span>
                </div>
                <div className="text-2xl font-bold text-foreground">{selectedAgent.successRate}%</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-purple-500" />
                  <span className="text-sm font-medium text-foreground">Avg Duration</span>
                </div>
                <div className="text-2xl font-bold text-foreground">{selectedAgent.avgExecutionTime}s</div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium text-foreground">Nodes</span>
                </div>
                <div className="text-2xl font-bold text-foreground">{selectedAgent.nodes}</div>
              </div>
            </div>

            {/* Recent Executions */}
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Executions</h3>
              <div className="space-y-3">
                {mockExecutions
                  .filter(exec => exec.agentId === selectedAgent.id)
                  .map((execution) => (
                    <div key={execution.id} className="flex items-center justify-between p-3 bg-background border border-border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-2 h-2 rounded-full", getExecutionStatusColor(execution.status))} />
                        <div>
                          <div className="text-sm font-medium text-foreground">
                            {execution.status.charAt(0).toUpperCase() + execution.status.slice(1)}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Started {execution.startTime.toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-foreground">
                          {execution.duration ? `${execution.duration}s` : 'Running...'}
                        </div>
                        {execution.error && (
                          <div className="text-xs text-red-500">{execution.error}</div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex items-center justify-center"
          >
            <div className="text-center">
              <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">Agent Orchestrator</h2>
              <p className="text-muted-foreground mb-4">
                Select an agent from the sidebar to view its details and manage executions.
              </p>
              <div className="flex gap-2 justify-center">
                <Link href="/agents">
                  <Button variant="outline">
                    <Bot className="w-4 h-4 mr-2" />
                    Create Agent
                  </Button>
                </Link>
                <Button variant="outline">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
