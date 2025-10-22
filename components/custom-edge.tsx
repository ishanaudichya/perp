"use client"

import { memo } from "react"
import { EdgeProps, getBezierPath, EdgeLabelRenderer, BaseEdge } from "reactflow"
import { motion } from "framer-motion"

export const CustomEdge = memo(({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  data,
  markerEnd,
}: EdgeProps) => {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  })

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          stroke: data?.color || "#10b981",
          strokeWidth: data?.thickness || 2,
          strokeDasharray: data?.dashed ? "5,5" : "none",
          ...style,
        }}
      />
      <EdgeLabelRenderer>
        {data?.label && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute pointer-events-none"
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            }}
          >
            <div className="bg-card border border-border rounded-md px-2 py-1 text-xs font-medium text-foreground shadow-sm">
              {data.label}
            </div>
          </motion.div>
        )}
      </EdgeLabelRenderer>
    </>
  )
})

CustomEdge.displayName = "CustomEdge"
