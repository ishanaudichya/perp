"use client"

import { useState, createElement } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  Search,
  ChevronRight,
  ChevronDown,
  Webhook,
  Clock,
  Mail,
  MessageSquare,
  Database,
  FileText,
  Image,
  Video,
  Music,
  Code,
  Zap,
  Brain,
  Bot,
  Settings,
  Shield,
  Globe,
  Smartphone,
  Monitor,
  Server,
  Cloud,
  Lock,
  Key,
  Users,
  BarChart3,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  Play,
  Pause,
  Square,
  RotateCcw,
  Download,
  Upload,
  Copy,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  Filter,
  Sort,
  Calendar,
  Timer,
  Bell,
  Star,
  Heart,
  ThumbsUp,
  ThumbsDown,
  Flag,
  Tag,
  Bookmark,
  Link,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Plus,
  Minus,
  Divide,
  Equal,
  Percent,
  DollarSign,
  Euro,
  Pound,
  Yen,
  Bitcoin,
  CreditCard,
  Wallet,
  Receipt,
  Package,
  Truck,
  Home,
  Building,
  MapPin,
  Navigation,
  Compass,
  Target,
  Crosshair,
  Focus,
  Camera,
  Mic,
  Headphones,
  Speaker,
  Volume2,
  VolumeX,
  Wifi,
  Bluetooth,
  Battery,
  BatteryCharging,
  Power,
  PowerOff,
  RefreshCw,
  RotateCw,
  Maximize,
  Minimize,
  Move,
  Move3D,
  Scale,
  Rotate,
  Flip,
  Mirror,
  Crop,
  Scissors,
  Eraser,
  Pen,
  Pencil,
  Brush,
  Palette,
  Droplet,
  Sun,
  Moon,
  CloudRain,
  CloudSnow,
  Wind,
  Thermometer,
  Gauge,
  Activity,
  Pulse,
  Heartbeat,
  Stethoscope,
  Pill,
  Syringe,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  LockKeyhole,
  Unlock,
  KeyRound,
  Fingerprint,
  Scan,
  QrCode,
  Barcode,
  Hash,
  AtSign,
  Hash as HashIcon,
  Percent as PercentIcon,
  Ampersand,
  Asterisk,
  Parentheses,
  Brackets,
  Braces,
  LessThan,
  GreaterThan,
  Equal as EqualIcon,
  NotEqual,
  Plus as PlusIcon,
  Minus as MinusIcon,
  X as XIcon,
  Divide as DivideIcon,
  Infinity,
  Pi,
  Sigma,
  Alpha,
  Beta,
  Gamma,
  Delta,
  Epsilon,
  Zeta,
  Eta,
  Theta,
  Iota,
  Kappa,
  Lambda,
  Mu,
  Nu,
  Xi,
  Omicron,
  Rho,
  Tau,
  Upsilon,
  Phi,
  Chi,
  Psi,
  Omega,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface NodeTemplate {
  id: string
  name: string
  description: string
  category: string
  type: "trigger" | "action" | "condition" | "transform" | "output"
  icon: string
  color: string
  inputs: number
  outputs: number
  properties: Record<string, any>
}

interface NodeLibraryProps {
  onClose: () => void
  onAddNode: (node: NodeTemplate) => void
}

const nodeCategories = [
  {
    name: "Triggers",
    description: "Start your workflow",
    icon: "Zap",
    color: "blue",
  },
  {
    name: "AI & ML",
    description: "Artificial intelligence and machine learning",
    icon: "Brain",
    color: "purple",
  },
  {
    name: "Communication",
    description: "Email, SMS, chat, and notifications",
    icon: "MessageSquare",
    color: "green",
  },
  {
    name: "Data",
    description: "Database, files, and data processing",
    icon: "Database",
    color: "orange",
  },
  {
    name: "Web & API",
    description: "HTTP requests, webhooks, and integrations",
    icon: "Globe",
    color: "cyan",
  },
  {
    name: "Logic",
    description: "Conditions, loops, and control flow",
    icon: "Settings",
    color: "gray",
  },
  {
    name: "Media",
    description: "Images, videos, and audio processing",
    icon: "Image",
    color: "pink",
  },
  {
    name: "Security",
    description: "Authentication, encryption, and security",
    icon: "Shield",
    color: "red",
  },
]

const nodeTemplates: NodeTemplate[] = [
  // Triggers
  {
    id: "webhook-trigger",
    name: "Webhook Trigger",
    description: "Starts workflow when webhook is called",
    category: "Triggers",
    type: "trigger",
    icon: "Webhook",
    color: "blue",
    inputs: 0,
    outputs: 1,
    properties: {
      url: "",
      method: "POST",
      headers: {},
      authentication: "none",
    },
  },
  {
    id: "schedule-trigger",
    name: "Schedule Trigger",
    description: "Runs workflow on a schedule",
    category: "Triggers",
    type: "trigger",
    icon: "Clock",
    color: "blue",
    inputs: 0,
    outputs: 1,
    properties: {
      frequency: "daily",
      time: "09:00",
      timezone: "UTC",
    },
  },
  {
    id: "email-trigger",
    name: "Email Trigger",
    description: "Starts when new email arrives",
    category: "Triggers",
    type: "trigger",
    icon: "Mail",
    color: "blue",
    inputs: 0,
    outputs: 1,
    properties: {
      email: "",
      folder: "inbox",
      filters: {},
    },
  },
  {
    id: "file-trigger",
    name: "File Trigger",
    description: "Starts when file is added to folder",
    category: "Triggers",
    type: "trigger",
    icon: "FileText",
    color: "blue",
    inputs: 0,
    outputs: 1,
    properties: {
      path: "",
      pattern: "*",
      recursive: false,
    },
  },

  // AI & ML
  {
    id: "openai-chat",
    name: "OpenAI Chat",
    description: "Generate text using OpenAI GPT models",
    category: "AI & ML",
    type: "action",
    icon: "Brain",
    color: "purple",
    inputs: 1,
    outputs: 1,
    properties: {
      model: "gpt-4",
      temperature: 0.7,
      maxTokens: 1000,
      systemPrompt: "",
    },
  },
  {
    id: "claude-chat",
    name: "Claude Chat",
    description: "Generate text using Anthropic Claude",
    category: "AI & ML",
    type: "action",
    icon: "Brain",
    color: "purple",
    inputs: 1,
    outputs: 1,
    properties: {
      model: "claude-3-sonnet",
      temperature: 0.7,
      maxTokens: 1000,
    },
  },
  {
    id: "image-generation",
    name: "Image Generation",
    description: "Generate images using DALL-E or Midjourney",
    category: "AI & ML",
    type: "action",
    icon: "Image",
    color: "purple",
    inputs: 1,
    outputs: 1,
    properties: {
      model: "dall-e-3",
      size: "1024x1024",
      quality: "standard",
    },
  },
  {
    id: "text-analysis",
    name: "Text Analysis",
    description: "Analyze sentiment, entities, and topics",
    category: "AI & ML",
    type: "action",
    icon: "BarChart3",
    color: "purple",
    inputs: 1,
    outputs: 1,
    properties: {
      analysisType: "sentiment",
      language: "auto",
    },
  },
  {
    id: "translation",
    name: "Translation",
    description: "Translate text between languages",
    category: "AI & ML",
    type: "action",
    icon: "Globe",
    color: "purple",
    inputs: 1,
    outputs: 1,
    properties: {
      sourceLanguage: "auto",
      targetLanguage: "en",
    },
  },

  // Communication
  {
    id: "send-email",
    name: "Send Email",
    description: "Send email notification",
    category: "Communication",
    type: "action",
    icon: "Mail",
    color: "green",
    inputs: 1,
    outputs: 1,
    properties: {
      to: "",
      subject: "",
      body: "",
      attachments: [],
    },
  },
  {
    id: "send-sms",
    name: "Send SMS",
    description: "Send SMS message",
    category: "Communication",
    type: "action",
    icon: "Smartphone",
    color: "green",
    inputs: 1,
    outputs: 1,
    properties: {
      to: "",
      message: "",
    },
  },
  {
    id: "slack-message",
    name: "Slack Message",
    description: "Send message to Slack channel",
    category: "Communication",
    type: "action",
    icon: "MessageSquare",
    color: "green",
    inputs: 1,
    outputs: 1,
    properties: {
      channel: "",
      message: "",
      attachments: [],
    },
  },
  {
    id: "discord-message",
    name: "Discord Message",
    description: "Send message to Discord channel",
    category: "Communication",
    type: "action",
    icon: "MessageSquare",
    color: "green",
    inputs: 1,
    outputs: 1,
    properties: {
      channel: "",
      message: "",
      embeds: [],
    },
  },
  {
    id: "push-notification",
    name: "Push Notification",
    description: "Send push notification",
    category: "Communication",
    type: "action",
    icon: "Bell",
    color: "green",
    inputs: 1,
    outputs: 1,
    properties: {
      title: "",
      body: "",
      icon: "",
      badge: "",
    },
  },

  // Data
  {
    id: "database-query",
    name: "Database Query",
    description: "Execute SQL query on database",
    category: "Data",
    type: "action",
    icon: "Database",
    color: "orange",
    inputs: 1,
    outputs: 1,
    properties: {
      connection: "",
      query: "",
      parameters: {},
    },
  },
  {
    id: "csv-reader",
    name: "CSV Reader",
    description: "Read and parse CSV file",
    category: "Data",
    type: "action",
    icon: "FileText",
    color: "orange",
    inputs: 1,
    outputs: 1,
    properties: {
      delimiter: ",",
      hasHeader: true,
      encoding: "utf-8",
    },
  },
  {
    id: "json-parser",
    name: "JSON Parser",
    description: "Parse JSON data",
    category: "Data",
    type: "action",
    icon: "Code",
    color: "orange",
    inputs: 1,
    outputs: 1,
    properties: {
      path: "",
      validate: true,
    },
  },
  {
    id: "data-transform",
    name: "Data Transform",
    description: "Transform and manipulate data",
    category: "Data",
    type: "transform",
    icon: "Settings",
    color: "orange",
    inputs: 1,
    outputs: 1,
    properties: {
      operations: [],
    },
  },
  {
    id: "data-filter",
    name: "Data Filter",
    description: "Filter data based on conditions",
    category: "Data",
    type: "action",
    icon: "Filter",
    color: "orange",
    inputs: 1,
    outputs: 1,
    properties: {
      conditions: [],
    },
  },

  // Web & API
  {
    id: "http-request",
    name: "HTTP Request",
    description: "Make HTTP request to API",
    category: "Web & API",
    type: "action",
    icon: "Globe",
    color: "cyan",
    inputs: 1,
    outputs: 1,
    properties: {
      url: "",
      method: "GET",
      headers: {},
      body: "",
      timeout: 30000,
    },
  },
  {
    id: "rest-api",
    name: "REST API",
    description: "Call REST API endpoint",
    category: "Web & API",
    type: "action",
    icon: "Server",
    color: "cyan",
    inputs: 1,
    outputs: 1,
    properties: {
      baseUrl: "",
      endpoint: "",
      method: "GET",
      authentication: "none",
    },
  },
  {
    id: "graphql-query",
    name: "GraphQL Query",
    description: "Execute GraphQL query",
    category: "Web & API",
    type: "action",
    icon: "Code",
    color: "cyan",
    inputs: 1,
    outputs: 1,
    properties: {
      endpoint: "",
      query: "",
      variables: {},
    },
  },
  {
    id: "oauth-authentication",
    name: "OAuth Authentication",
    description: "Authenticate using OAuth 2.0",
    category: "Web & API",
    type: "action",
    icon: "Key",
    color: "cyan",
    inputs: 1,
    outputs: 1,
    properties: {
      clientId: "",
      clientSecret: "",
      scope: "",
      redirectUri: "",
    },
  },

  // Logic
  {
    id: "condition",
    name: "Condition",
    description: "Branch workflow based on condition",
    category: "Logic",
    type: "condition",
    icon: "Settings",
    color: "gray",
    inputs: 1,
    outputs: 2,
    properties: {
      condition: "",
      operator: "equals",
      value: "",
    },
  },
  {
    id: "switch",
    name: "Switch",
    description: "Route data based on value",
    category: "Logic",
    type: "condition",
    icon: "Settings",
    color: "gray",
    inputs: 1,
    outputs: 5,
    properties: {
      field: "",
      cases: [],
    },
  },
  {
    id: "loop",
    name: "Loop",
    description: "Repeat actions for each item",
    category: "Logic",
    type: "action",
    icon: "RotateCcw",
    color: "gray",
    inputs: 1,
    outputs: 1,
    properties: {
      maxIterations: 100,
      breakCondition: "",
    },
  },
  {
    id: "delay",
    name: "Delay",
    description: "Wait for specified time",
    category: "Logic",
    type: "action",
    icon: "Timer",
    color: "gray",
    inputs: 1,
    outputs: 1,
    properties: {
      duration: 1000,
      unit: "milliseconds",
    },
  },
  {
    id: "merge",
    name: "Merge",
    description: "Combine multiple data streams",
    category: "Logic",
    type: "action",
    icon: "Plus",
    color: "gray",
    inputs: 3,
    outputs: 1,
    properties: {
      strategy: "first",
    },
  },

  // Media
  {
    id: "image-resize",
    name: "Image Resize",
    description: "Resize and optimize images",
    category: "Media",
    type: "action",
    icon: "Image",
    color: "pink",
    inputs: 1,
    outputs: 1,
    properties: {
      width: 800,
      height: 600,
      quality: 80,
      format: "jpeg",
    },
  },
  {
    id: "video-convert",
    name: "Video Convert",
    description: "Convert video format",
    category: "Media",
    type: "action",
    icon: "Video",
    color: "pink",
    inputs: 1,
    outputs: 1,
    properties: {
      format: "mp4",
      quality: "medium",
      resolution: "720p",
    },
  },
  {
    id: "audio-extract",
    name: "Audio Extract",
    description: "Extract audio from video",
    category: "Media",
    type: "action",
    icon: "Music",
    color: "pink",
    inputs: 1,
    outputs: 1,
    properties: {
      format: "mp3",
      quality: "high",
    },
  },
  {
    id: "thumbnail-generate",
    name: "Thumbnail Generate",
    description: "Generate video thumbnails",
    category: "Media",
    type: "action",
    icon: "Camera",
    color: "pink",
    inputs: 1,
    outputs: 1,
    properties: {
      time: "00:00:05",
      size: "320x240",
      format: "jpeg",
    },
  },

  // Security
  {
    id: "encrypt",
    name: "Encrypt",
    description: "Encrypt sensitive data",
    category: "Security",
    type: "action",
    icon: "Lock",
    color: "red",
    inputs: 1,
    outputs: 1,
    properties: {
      algorithm: "AES-256",
      key: "",
    },
  },
  {
    id: "decrypt",
    name: "Decrypt",
    description: "Decrypt encrypted data",
    category: "Security",
    type: "action",
    icon: "Unlock",
    color: "red",
    inputs: 1,
    outputs: 1,
    properties: {
      algorithm: "AES-256",
      key: "",
    },
  },
  {
    id: "hash",
    name: "Hash",
    description: "Generate hash of data",
    category: "Security",
    type: "action",
    icon: "Hash",
    color: "red",
    inputs: 1,
    outputs: 1,
    properties: {
      algorithm: "SHA-256",
    },
  },
  {
    id: "jwt-verify",
    name: "JWT Verify",
    description: "Verify JWT token",
    category: "Security",
    type: "action",
    icon: "Shield",
    color: "red",
    inputs: 1,
    outputs: 1,
    properties: {
      secret: "",
      algorithm: "HS256",
    },
  },
]

export function NodeLibrary({ onClose, onAddNode }: NodeLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState("Triggers")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredNodes = nodeTemplates.filter((node) => {
    const matchesCategory = node.category === selectedCategory
    const matchesSearch = node.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         node.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getIcon = (iconName: string) => {
    const iconMap: Record<string, any> = {
      Webhook, Clock, Mail, MessageSquare, Database, FileText, Image, Video, Music,
      Code, Zap, Brain, Bot, Settings, Shield, Globe, Smartphone, Monitor, Server,
      Cloud, Lock, Key, Users, BarChart3, TrendingUp, AlertCircle, CheckCircle,
      XCircle, Play, Pause, Square, RotateCcw, Download, Upload, Copy, Trash2,
      Edit, Eye, EyeOff, Filter, Sort, Calendar, Timer, Bell, Star, Heart,
      ThumbsUp, ThumbsDown, Flag, Tag, Bookmark, Link, ExternalLink, ArrowRight,
      ArrowLeft, ArrowUp, ArrowDown, Plus, Minus, Divide, Equal, Percent,
      DollarSign, Euro, Pound, Yen, Bitcoin, CreditCard, Wallet, Receipt,
      Package, Truck, Home, Building, MapPin, Navigation, Compass, Target,
      Crosshair, Focus, Camera, Mic, Headphones, Speaker, Volume2, VolumeX,
      Wifi, Bluetooth, Battery, BatteryCharging, Power, PowerOff, RefreshCw,
      RotateCw, Maximize, Minimize, Move, Move3D, Scale, Rotate, Flip, Mirror,
      Crop, Scissors, Eraser, Pen, Pencil, Brush, Palette, Droplet, Sun, Moon,
      CloudRain, CloudSnow, Wind, Thermometer, Gauge, Activity, Pulse, Heartbeat,
      Stethoscope, Pill, Syringe, ShieldCheck, ShieldAlert, ShieldX, LockKeyhole,
      Unlock, KeyRound, Fingerprint, Scan, QrCode, Barcode, Hash, AtSign,
      Ampersand, Asterisk, Parentheses, Brackets, Braces, LessThan, GreaterThan,
      NotEqual, Infinity, Pi, Sigma, Alpha, Beta, Gamma, Delta, Epsilon, Zeta,
      Eta, Theta, Iota, Kappa, Lambda, Mu, Nu, Xi, Omicron, Rho, Tau, Upsilon,
      Phi, Chi, Psi, Omega,
    }
    return iconMap[iconName] || Settings
  }

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, string> = {
      blue: "bg-blue-100 text-blue-600 border-blue-200",
      purple: "bg-purple-100 text-purple-600 border-purple-200",
      green: "bg-green-100 text-green-600 border-green-200",
      orange: "bg-orange-100 text-orange-600 border-orange-200",
      cyan: "bg-cyan-100 text-cyan-600 border-cyan-200",
      gray: "bg-gray-100 text-gray-600 border-gray-200",
      pink: "bg-pink-100 text-pink-600 border-pink-200",
      red: "bg-red-100 text-red-600 border-red-200",
    }
    return colorMap[color] || "bg-gray-100 text-gray-600 border-gray-200"
  }

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="fixed right-0 top-0 h-full w-96 bg-card border-l border-border z-50 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Node Library</h2>
          <p className="text-sm text-muted-foreground">Add nodes to your workflow</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search nodes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="p-4 border-b border-border">
        <div className="space-y-1">
          {nodeCategories.map((category) => (
            <Button
              key={category.name}
              variant={selectedCategory === category.name ? "secondary" : "ghost"}
              className="w-full justify-start p-2 h-auto"
              onClick={() => setSelectedCategory(category.name)}
            >
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-md flex items-center justify-center ${getColorClasses(category.color)}`}>
                  {createElement(getIcon(category.icon), { className: "w-3 h-3" })}
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium">{category.name}</div>
                  <div className="text-xs text-muted-foreground">{category.description}</div>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </div>

      {/* Nodes */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          {filteredNodes.map((node) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="bg-background border border-border rounded-lg p-3 hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => onAddNode(node)}
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getColorClasses(node.color)}`}>
                  {createElement(getIcon(node.icon), { className: "w-4 h-4" })}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-sm text-foreground">{node.name}</h3>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground capitalize">{node.type}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{node.description}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{node.inputs} input{node.inputs !== 1 ? 's' : ''}</span>
                    <span>•</span>
                    <span>{node.outputs} output{node.outputs !== 1 ? 's' : ''}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="text-xs text-muted-foreground text-center">
          {filteredNodes.length} nodes available
        </div>
      </div>
    </motion.div>
  )
}
