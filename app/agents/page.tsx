"use client"

import { useState, useCallback, useRef } from "react"
import { motion } from "framer-motion"
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  NodeTypes,
  EdgeTypes,
  BackgroundVariant,
} from "reactflow"
import "reactflow/dist/style.css"

import { AgentSidebar } from "@/components/agent-sidebar"
import { PropertiesPanel } from "@/components/properties-panel"
import { NodeLibrary } from "@/components/node-library"
import { WorkflowToolbar } from "@/components/workflow-toolbar"
import { CustomNode } from "@/components/custom-node"
import { CustomEdge } from "@/components/custom-edge"

// Node and edge types
const nodeTypes: NodeTypes = {
  custom: CustomNode,
}

const edgeTypes: EdgeTypes = {
  custom: CustomEdge,
}

// Initial nodes and edges
const initialNodes: Node[] = [
  {
    id: "1",
    type: "custom",
    position: { x: 100, y: 100 },
    data: {
      label: "Webhook Trigger",
      type: "trigger",
      category: "triggers",
      description: "Starts workflow when webhook is called",
      icon: "Webhook",
      color: "blue",
    },
  },
  {
    id: "2",
    type: "custom",
    position: { x: 400, y: 100 },
    data: {
      label: "AI Processing",
      type: "action",
      category: "ai",
      description: "Process data with AI model",
      icon: "Brain",
      color: "purple",
    },
  },
  {
    id: "3",
    type: "custom",
    position: { x: 700, y: 100 },
    data: {
      label: "Send Email",
      type: "action",
      category: "communication",
      description: "Send email notification",
      icon: "Mail",
      color: "green",
    },
  },
]

const initialEdges: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    type: "custom",
    animated: true,
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    type: "custom",
    animated: true,
  },
]

export default function AgentsPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [showNodeLibrary, setShowNodeLibrary] = useState(false)
  const [showProperties, setShowProperties] = useState(false)
  const [workflowName, setWorkflowName] = useState("New Workflow")
  const reactFlowWrapper = useRef<HTMLDivElement>(null)

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
    setShowProperties(true)
  }, [])

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
    setShowProperties(false)
  }, [])

  const addNode = useCallback((nodeTemplate: any) => {
    const newNode: Node = {
      id: `${Date.now()}`,
      type: "custom",
      position: {
        x: Math.random() * 400 + 100,
        y: Math.random() * 400 + 100,
      },
      data: {
        ...nodeTemplate,
        id: `${Date.now()}`,
      },
    }
    setNodes((nds) => [...nds, newNode])
  }, [setNodes])

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar - Agent Library */}
      <AgentSidebar
        onNewAgent={() => {
          setWorkflowName("New Workflow")
          setNodes([])
          setEdges([])
        }}
        onSelectAgent={(agent: any) => {
          setWorkflowName(agent.name)
          setNodes(agent.nodes || [])
          setEdges(agent.edges || [])
        }}
      />

      {/* Main Workflow Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <WorkflowToolbar
          workflowName={workflowName}
          onNameChange={setWorkflowName}
          onSave={() => {
            // Save workflow logic here
            console.log("Saving workflow:", { workflowName, nodes, edges })
          }}
          onRun={() => {
            // Run workflow logic here
            console.log("Running workflow:", { nodes, edges })
          }}
          onToggleNodeLibrary={() => setShowNodeLibrary(!showNodeLibrary)}
        />

        {/* ReactFlow Canvas */}
        <div className="flex-1 relative" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            attributionPosition="bottom-left"
            className="bg-background"
            connectionMode="loose" as any
            defaultEdgeOptions={{
              type: "custom",
              animated: true,
              style: { stroke: "#10b981", strokeWidth: 2 },
            }}
            connectionLineStyle={{ stroke: "#10b981", strokeWidth: 2 }}
            snapToGrid={true}
            snapGrid={[20, 20]}
          >
            <Controls className="bg-card border-border" />
            <MiniMap
              className="bg-card border-border"
              nodeColor={(node) => {
                const colorMap: Record<string, string> = {
                  blue: "#3b82f6",
                  purple: "#8b5cf6",
                  green: "#10b981",
                  red: "#ef4444",
                  yellow: "#f59e0b",
                  gray: "#6b7280",
                }
                return colorMap[node.data?.color] || "#6b7280"
              }}
              maskColor="rgba(0, 0, 0, 0.1)"
              style={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
              }}
            />
            <Background
              variant={BackgroundVariant.Dots}
              gap={20}
              size={1}
              color="hsl(var(--muted-foreground))"
            />
          </ReactFlow>
        </div>
      </div>

      {/* Node Library Panel */}
      {showNodeLibrary && (
        <NodeLibrary
          onClose={() => setShowNodeLibrary(false)}
          onAddNode={addNode}
        />
      )}

      {/* Properties Panel */}
      {showProperties && selectedNode && (
        <PropertiesPanel
          node={selectedNode}
          onClose={() => {
            setShowProperties(false)
            setSelectedNode(null)
          }}
          onUpdateNode={(updatedNode: any) => {
            setNodes((nds) =>
              nds.map((node) =>
                node.id === updatedNode.id ? updatedNode : node
              )
            )
          }}
        />
      )}
    </div>
  )
}
