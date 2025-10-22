"use client"

import { memo, useCallback } from "react"
import { Handle, Position, NodeProps } from "reactflow"
import { motion } from "framer-motion"
import {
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
  Ampersand,
  Asterisk,
  Parentheses,
  Brackets,
  Braces,
  Infinity,
  Pi,
  Sigma,
} from "lucide-react"
import { cn } from "@/lib/utils"

const getIcon = (iconName: string) => {
  const iconMap: Record<string, any> = {
    Webhook, Clock, Mail, MessageSquare, Database, FileText, Image, Video, Music,
    Code, Zap, Brain, Bot, Settings, Shield, Globe, Smartphone, Monitor, Server,
    Cloud, Lock, Key, Users, BarChart3, TrendingUp, AlertCircle, CheckCircle,
    XCircle, Play, Pause, Square, RotateCcw, Download, Upload, Copy, Trash2,
    Edit, Eye, EyeOff, Filter, Calendar, Timer, Bell, Star, Heart,
    ThumbsUp, ThumbsDown, Flag, Tag, Bookmark, Link, ExternalLink, ArrowRight,
    ArrowLeft, ArrowUp, ArrowDown, Plus, Minus, Divide, Equal, Percent,
    DollarSign, Euro, Bitcoin, CreditCard, Wallet, Receipt,
    Package, Truck, Home, Building, MapPin, Navigation, Compass, Target,
    Crosshair, Focus, Camera, Mic, Headphones, Speaker, Volume2, VolumeX,
    Wifi, Bluetooth, Battery, BatteryCharging, Power, PowerOff, RefreshCw,
    RotateCw, Maximize, Minimize, Move, Move3D, Scale,
    Crop, Scissors, Eraser, Pen, Pencil, Brush, Palette, Droplet, Sun, Moon,
    CloudRain, CloudSnow, Wind, Thermometer, Gauge, Activity,
    Stethoscope, Pill, Syringe, ShieldCheck, ShieldAlert, ShieldX, LockKeyhole,
    Unlock, KeyRound, Fingerprint, Scan, QrCode, Barcode, Hash, AtSign,
    Ampersand, Asterisk, Parentheses, Brackets, Braces,
    Infinity, Pi, Sigma,
  }
  return iconMap[iconName] || Settings
}

const getColorClasses = (color: string, type: string) => {
  const baseClasses = "border-2 transition-all duration-200"
  
  if (type === "trigger") {
    const colorMap: Record<string, string> = {
      blue: "bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100",
      purple: "bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100",
      green: "bg-green-50 border-green-200 text-green-700 hover:bg-green-100",
      orange: "bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100",
      cyan: "bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100",
      gray: "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100",
      pink: "bg-pink-50 border-pink-200 text-pink-700 hover:bg-pink-100",
      red: "bg-red-50 border-red-200 text-red-700 hover:bg-red-100",
    }
    return `${baseClasses} ${colorMap[color] || colorMap.gray}`
  }
  
  if (type === "action") {
    const colorMap: Record<string, string> = {
      blue: "bg-blue-100 border-blue-300 text-blue-800 hover:bg-blue-200",
      purple: "bg-purple-100 border-purple-300 text-purple-800 hover:bg-purple-200",
      green: "bg-green-100 border-green-300 text-green-800 hover:bg-green-200",
      orange: "bg-orange-100 border-orange-300 text-orange-800 hover:bg-orange-200",
      cyan: "bg-cyan-100 border-cyan-300 text-cyan-800 hover:bg-cyan-200",
      gray: "bg-gray-100 border-gray-300 text-gray-800 hover:bg-gray-200",
      pink: "bg-pink-100 border-pink-300 text-pink-800 hover:bg-pink-200",
      red: "bg-red-100 border-red-300 text-red-800 hover:bg-red-200",
    }
    return `${baseClasses} ${colorMap[color] || colorMap.gray}`
  }
  
  if (type === "condition") {
    const colorMap: Record<string, string> = {
      blue: "bg-blue-200 border-blue-400 text-blue-900 hover:bg-blue-300",
      purple: "bg-purple-200 border-purple-400 text-purple-900 hover:bg-purple-300",
      green: "bg-green-200 border-green-400 text-green-900 hover:bg-green-300",
      orange: "bg-orange-200 border-orange-400 text-orange-900 hover:bg-orange-300",
      cyan: "bg-cyan-200 border-cyan-400 text-cyan-900 hover:bg-cyan-300",
      gray: "bg-gray-200 border-gray-400 text-gray-900 hover:bg-gray-300",
      pink: "bg-pink-200 border-pink-400 text-pink-900 hover:bg-pink-300",
      red: "bg-red-200 border-red-400 text-red-900 hover:bg-red-300",
    }
    return `${baseClasses} ${colorMap[color] || colorMap.gray}`
  }
  
  if (type === "transform") {
    const colorMap: Record<string, string> = {
      blue: "bg-blue-300 border-blue-500 text-blue-900 hover:bg-blue-400",
      purple: "bg-purple-300 border-purple-500 text-purple-900 hover:bg-purple-400",
      green: "bg-green-300 border-green-500 text-green-900 hover:bg-green-400",
      orange: "bg-orange-300 border-orange-500 text-orange-900 hover:bg-orange-400",
      cyan: "bg-cyan-300 border-cyan-500 text-cyan-900 hover:bg-cyan-400",
      gray: "bg-gray-300 border-gray-500 text-gray-900 hover:bg-gray-400",
      pink: "bg-pink-300 border-pink-500 text-pink-900 hover:bg-pink-400",
      red: "bg-red-300 border-red-500 text-red-900 hover:bg-red-400",
    }
    return `${baseClasses} ${colorMap[color] || colorMap.gray}`
  }
  
  if (type === "output") {
    const colorMap: Record<string, string> = {
      blue: "bg-blue-400 border-blue-600 text-white hover:bg-blue-500",
      purple: "bg-purple-400 border-purple-600 text-white hover:bg-purple-500",
      green: "bg-green-400 border-green-600 text-white hover:bg-green-500",
      orange: "bg-orange-400 border-orange-600 text-white hover:bg-orange-500",
      cyan: "bg-cyan-400 border-cyan-600 text-white hover:bg-cyan-500",
      gray: "bg-gray-400 border-gray-600 text-white hover:bg-gray-500",
      pink: "bg-pink-400 border-pink-600 text-white hover:bg-pink-500",
      red: "bg-red-400 border-red-600 text-white hover:bg-red-500",
    }
    return `${baseClasses} ${colorMap[color] || colorMap.gray}`
  }
  
  return `${baseClasses} bg-gray-100 border-gray-300 text-gray-800 hover:bg-gray-200`
}

export const CustomNode = memo(({ data, selected }: NodeProps) => {
  const IconComponent = getIcon(data.icon)
  
  const getNodeShape = (type: string) => {
    switch (type) {
      case "trigger":
        return "rounded-full"
      case "condition":
        return "rounded-lg"
      case "transform":
        return "rounded-lg"
      case "output":
        return "rounded-lg"
      default:
        return "rounded-lg"
    }
  }

  const getNodeSize = (type: string) => {
    switch (type) {
      case "trigger":
        return "w-24 h-24"
      case "condition":
        return "w-32 h-16"
      case "transform":
        return "w-32 h-16"
      case "output":
        return "w-32 h-16"
      default:
        return "w-32 h-16"
    }
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative flex flex-col items-center justify-center p-2 shadow-lg",
        getNodeShape(data.type),
        getNodeSize(data.type),
        getColorClasses(data.color, data.type),
        selected && "ring-2 ring-blue-500 ring-offset-2"
      )}
    >
      {/* Input Handles */}
      {data.inputs > 0 && (
        <Handle
          type="target"
          position={Position.Left}
          className="w-4 h-4 bg-blue-500 border-2 border-white hover:bg-blue-600 transition-colors"
          style={{ left: -8 }}
        />
      )}
      
      {/* Multiple Input Handles */}
      {data.inputs > 1 && (
        <>
          <Handle
            type="target"
            position={Position.Top}
            className="w-4 h-4 bg-blue-500 border-2 border-white hover:bg-blue-600 transition-colors"
            style={{ top: -8 }}
          />
          <Handle
            type="target"
            position={Position.Bottom}
            className="w-4 h-4 bg-blue-500 border-2 border-white hover:bg-blue-600 transition-colors"
            style={{ bottom: -8 }}
          />
        </>
      )}

      {/* Node Content */}
      <div className="flex flex-col items-center justify-center px-2">
        <IconComponent className="w-8 h-8 mb-2" />
        <span className="text-sm font-semibold text-center leading-tight max-w-full break-words">
          {data.label}
        </span>
      </div>

      {/* Output Handles */}
      {data.outputs > 0 && (
        <Handle
          type="source"
          position={Position.Right}
          className="w-4 h-4 bg-green-500 border-2 border-white hover:bg-green-600 transition-colors"
          style={{ right: -8 }}
        />
      )}
      
      {/* Multiple Output Handles */}
      {data.outputs > 1 && (
        <>
          <Handle
            type="source"
            position={Position.Top}
            className="w-4 h-4 bg-green-500 border-2 border-white hover:bg-green-600 transition-colors"
            style={{ top: -8 }}
          />
          <Handle
            type="source"
            position={Position.Bottom}
            className="w-4 h-4 bg-green-500 border-2 border-white hover:bg-green-600 transition-colors"
            style={{ bottom: -8 }}
          />
        </>
      )}

      {/* Node Type Badge */}
      <div className="absolute -top-2 -right-2 bg-white border border-gray-300 rounded-full px-1 py-0.5 text-xs font-medium text-gray-600">
        {data.type}
      </div>

      {/* Status Indicator */}
      {data.status && (
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse" />
      )}
    </motion.div>
  )
})

CustomNode.displayName = "CustomNode"
