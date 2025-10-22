# Nexus AI - Intelligent Agent Platform

A modern, minimalist AI chat interface built with Next.js, featuring a ChatGPT/Perplexity-inspired design with advanced agent capabilities.

## Features

### 🤖 Chat Interface
- **Modern UI**: Clean, dark-themed interface inspired by ChatGPT and Perplexity
- **Model Selection**: Choose from multiple AI models (GPT-4o, Claude, etc.)
- **Reasoning Modes**: Fast, Balanced, and Thorough response modes
- **Real-time Typing**: Animated typing indicators and loading states
- **Markdown Support**: Rich text rendering with code syntax highlighting

### 🔧 Agent Builder
- **Visual Workflow Designer**: Drag-and-drop interface with ReactFlow
- **Comprehensive Node Library**: 50+ pre-built nodes across 8 categories
- **Professional Properties Panel**: Detailed node configuration and testing
- **Workflow Management**: Save, load, and organize agent workflows
- **Real-time Preview**: Live workflow execution and debugging

### 🎨 Design & UX
- **Minimalist Dark Theme**: Custom dark theme with subtle gradients
- **Smooth Animations**: Framer Motion powered spring animations
- **Responsive Layout**: Collapsible sidebar and adaptive design
- **PromptKit Integration**: Professional chat components
- **Accessibility**: Full keyboard navigation and screen reader support

### 🛠️ Technical Stack
- **Next.js 14**: App Router with TypeScript
- **Tailwind CSS**: Utility-first styling with custom design system
- **Framer Motion**: Smooth animations and transitions
- **AI SDK**: Ready for OpenAI, Anthropic, and other providers
- **shadcn/ui**: High-quality, accessible components

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nexus-ai
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
nexus-ai/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and theme
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main chat interface
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── sidebar.tsx       # Collapsible sidebar
│   ├── chat-interface.tsx # Main chat UI
│   ├── loading-dots.tsx  # Animated loading indicator
│   ├── agent-sidebar.tsx # Agent library sidebar
│   ├── workflow-toolbar.tsx # Workflow toolbar
│   ├── node-library.tsx  # Node library panel
│   ├── custom-node.tsx   # ReactFlow custom nodes
│   ├── custom-edge.tsx   # ReactFlow custom edges
│   └── properties-panel.tsx # Node properties panel
├── lib/                  # Utilities and services
│   ├── ai-service.ts     # AI integration service
│   └── utils.ts          # Helper functions
└── public/               # Static assets
```

## Configuration

### AI Service Setup

The AI service is currently configured for prototyping with mock responses. To connect to real AI providers:

1. Install the AI SDK provider:
```bash
npm install @ai-sdk/openai @ai-sdk/anthropic
```

2. Set up environment variables:
```bash
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_anthropic_key
```

3. Update `lib/ai-service.ts` to use real providers instead of mock responses.

### Customization

- **Theme**: Modify `app/globals.css` for custom colors and styling
- **Models**: Add new models in `components/sidebar.tsx`
- **Animations**: Adjust Framer Motion settings in components
- **Layout**: Customize the sidebar and chat interface layouts

## Roadmap

### Phase 1: Chat Interface ✅
- [x] Modern chat UI with ChatGPT/Perplexity design
- [x] Model selection and reasoning modes
- [x] Smooth animations and interactions
- [x] AI SDK integration foundation

### Phase 2: Agent Builder ✅
- [x] Visual workflow designer with ReactFlow
- [x] Node-based agent creation
- [x] Comprehensive node library (50+ nodes)
- [x] Professional properties panel
- [x] Workflow automation and testing

### Phase 3: Agent Orchestration (Future)
- [ ] Multi-agent communication
- [ ] Scaling and load balancing
- [ ] Agent monitoring and analytics
- [ ] Enterprise deployment features

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the component library
- [PromptKit](https://promptkit.com/) for chat components
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Vercel AI SDK](https://sdk.vercel.ai/) for AI integration
