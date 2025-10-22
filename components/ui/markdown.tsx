import { cn } from "@/lib/utils"
import { memo } from "react"
import ReactMarkdown, { Components } from "react-markdown"
import remarkBreaks from "remark-breaks"
import remarkGfm from "remark-gfm"
import { CodeBlock, CodeBlockCode } from "./code-block"

export type MarkdownProps = {
  children: string
  id?: string
  className?: string
  components?: Partial<Components>
}

function extractLanguage(className?: string): string {
  if (!className) return "plaintext"
  const match = className.match(/language-(\w+)/)
  return match ? match[1] : "plaintext"
}

const INITIAL_COMPONENTS: Partial<Components> = {
  code: function CodeComponent({ className, children, ...props }) {
    const isInline =
      !props.node?.position?.start.line ||
      props.node?.position?.start.line === props.node?.position?.end.line

    if (isInline) {
      return (
        <span
          className={cn(
            "bg-muted rounded-sm px-1 font-mono text-sm",
            className
          )}
          {...props}
        >
          {children}
        </span>
      )
    }

    const language = extractLanguage(className)

    return (
      <CodeBlock className={className}>
        <CodeBlockCode code={children as string} language={language} />
      </CodeBlock>
    )
  },
  pre: function PreComponent({ children }) {
    return <>{children}</>
  },
  p: function ParagraphComponent({ children }) {
    return <p className="mb-2 last:mb-0">{children}</p>
  },
  h1: function H1Component({ children }) {
    return <h1 className="text-2xl font-bold mb-4">{children}</h1>
  },
  h2: function H2Component({ children }) {
    return <h2 className="text-xl font-semibold mb-3">{children}</h2>
  },
  h3: function H3Component({ children }) {
    return <h3 className="text-lg font-medium mb-2">{children}</h3>
  },
  ul: function UlComponent({ children }) {
    return <ul className="list-disc list-inside mb-2 space-y-1">{children}</ul>
  },
  ol: function OlComponent({ children }) {
    return <ol className="list-decimal list-inside mb-2 space-y-1">{children}</ol>
  },
  blockquote: function BlockquoteComponent({ children }) {
    return (
      <blockquote className="border-l-4 border-muted-foreground pl-4 italic mb-2">
        {children}
      </blockquote>
    )
  },
}

function MarkdownComponent({
  children,
  id,
  className,
  components = INITIAL_COMPONENTS,
}: MarkdownProps) {
  return (
    <div className={className} id={id}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}

const Markdown = memo(MarkdownComponent)
Markdown.displayName = "Markdown"

export { Markdown }
