"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { ChatInterface } from "@/components/chat-interface"
import { aiService, type ChatMessage } from "@/lib/ai-service"
import Link from "next/link"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  isStreaming?: boolean
}

interface Chat {
  id: string
  title: string
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [chats, setChats] = useState<Chat[]>([
    {
      id: "1",
      title: "Understanding AI Concepts",
      timestamp: new Date(Date.now() - 86400000),
    },
    {
      id: "2", 
      title: "Python Development Help",
      timestamp: new Date(Date.now() - 172800000),
    },
    {
      id: "3",
      title: "Creative Writing Assistance", 
      timestamp: new Date(Date.now() - 259200000),
    },
  ])
  const [currentChatId, setCurrentChatId] = useState<string | undefined>()
  const [selectedModel, setSelectedModel] = useState("gpt-4o")
  const [reasoningMode, setReasoningMode] = useState("balanced")
  const [isLoading, setIsLoading] = useState(false)

  const handleNewChat = () => {
    setCurrentChatId(undefined)
    setMessages([])
  }

  const handleSelectChat = (id: string) => {
    setCurrentChatId(id)
    // In a real app, you'd load the chat messages here
    setMessages([])
  }

  // Update AI service when model or reasoning mode changes
  useEffect(() => {
    aiService.updateModel(selectedModel)
    aiService.updateReasoningMode(reasoningMode)
  }, [selectedModel, reasoningMode])

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    try {
      // Convert messages to AI service format
      const chatMessages: ChatMessage[] = [
        ...messages.map(msg => ({ role: msg.role, content: msg.content })),
        { role: "user", content }
      ]

      const response = await aiService.generateResponse(chatMessages)
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.content,
        timestamp: new Date(),
      }
      
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error generating response:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error while generating a response. Please try again.",
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        chats={chats}
        currentChatId={currentChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
        reasoningMode={reasoningMode}
        onReasoningChange={setReasoningMode}
      />
      <div className="flex-1 flex flex-col">
        <ChatInterface
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          selectedModel={selectedModel}
          reasoningMode={reasoningMode}
        />
      </div>
    </div>
  )
}
