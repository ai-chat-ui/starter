# AI Chat UI Starter

A complete starter template for building AI chat interfaces with @ai-chat-ui packages, built with Vite + React + TypeScript + Tailwind CSS.

## What's Included

- ✅ **@ai-chat-ui/react** - React components for AI chat UI
- ✅ **@ai-chat-ui/core** - Core runtime for AG-UI protocol
- ✅ **Vite** - Fast development server and build tool
- ✅ **TypeScript** - Type safety
- ✅ **Tailwind CSS** - Utility-first CSS framework
- ✅ **shadcn/ui** - Pre-configured with resizable component
- ✅ **React 19** - Latest React features

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Start Development Server

```bash
pnpm dev
```

The app will be available at [http://localhost:5173](http://localhost:5173)

## Project Structure

```
src/
├── components/
│   └── ui/
│       └── resizable.tsx    # shadcn resizable component
├── lib/
│   └── utils.ts            # Utility functions
├── App.tsx                 # Main app component
├── main.tsx               # App entry point
└── index.css              # Global styles with Tailwind

```

## Adding More Components

This starter uses shadcn/ui for components. To add more:

```bash
npx shadcn@latest add button
npx shadcn@latest add dialog
npx shadcn@latest add input
```

See [shadcn/ui docs](https://ui.shadcn.com) for all available components.

## Customization

### Styling

- Edit `src/index.css` to customize Tailwind theme
- Modify `tailwind.config.js` for Tailwind configuration
- Update CSS variables in `src/index.css` for color scheme

### Components

The starter includes:

- `ChatPanel` - Pre-built chat interface from @ai-chat-ui/react
- `AgentClient` - Client wrapper for AG-UI protocol
- `Resizable` - shadcn resizable panels component

## Building for Production

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

## Learn More

- [AI Chat UI Documentation](https://github.com/ai-chat-ui/ai-chat-ui)
- [AG-UI Protocol](https://github.com/ag-ui/ag-ui)
- [shadcn/ui](https://ui.shadcn.com)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
