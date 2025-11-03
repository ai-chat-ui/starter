# Development Guide

This guide explains how the AI Chat UI starter template works and how to extend it.

## Architecture

### AG-UI Protocol

This application uses the [AG-UI protocol](https://docs.ag-ui.com) for real-time, event-driven communication between the client and AI agent.

**Key concepts:**

- **Events**: All communication happens through typed events (TEXT_MESSAGE_START, TEXT_MESSAGE_CONTENT, etc.)
- **SSE Streaming**: Server-Sent Events for real-time updates
- **HttpAgent**: Client-side agent for managing event streams

### Components

#### Frontend (`components/`)

**`chat.tsx`** - Main chat interface

- Manages message state and streaming
- Handles HttpAgent event subscriptions
- Coordinates UI updates

**`message.tsx`** - Message display component

- Renders user and assistant messages
- Shows streaming indicator
- Handles message formatting

**`input.tsx`** - Message input component

- Text input with keyboard shortcuts
- Submit handling
- Loading states

#### Backend (`app/`)

**`agent.ts`** - Mastra agent configuration

- Sets up OpenAI model
- Configures memory storage
- Defines agent instructions

**`api/agent/route.ts`** - AG-UI endpoint

- Receives message requests
- Streams responses as SSE
- Handles AG-UI event formatting

## Event Flow

```
1. User types message
   ↓
2. Chat component sends to /api/agent
   ↓
3. API creates/retrieves Mastra agent
   ↓
4. Agent processes with OpenAI
   ↓
5. Events streamed back to client:
   - TEXT_MESSAGE_START
   - TEXT_MESSAGE_CONTENT (multiple)
   - TEXT_MESSAGE_END
   - RUN_FINISHED
   ↓
6. UI updates in real-time
```

## Adding Features

### Add a Tool

1. Create `tools/my-tool.ts`:

```typescript
import { createTool } from "@mastra/core/tools";
import { z } from "zod";

export const myTool = createTool({
  id: "my-tool",
  description: "Description of what the tool does",
  inputSchema: z.object({
    param: z.string().describe("Parameter description"),
  }),
  outputSchema: z.object({
    result: z.string(),
  }),
  execute: async ({ context }) => {
    // Tool implementation
    return { result: "..." };
  },
});
```

2. Add to agent in `app/agent.ts`:

```typescript
import { myTool } from "./tools/my-tool";

export const createAgent = (threadId: string) => {
  return new MastraAgent({
    agent: new Agent({
      // ...
      tools: { myTool },
    }),
    threadId,
  });
};
```

3. Handle tool events in `app/api/agent/route.ts`:

```typescript
onToolCallStartEvent({ event }) {
  controller.enqueue(
    encoder.encode(`data: ${JSON.stringify(event)}\n\n`)
  );
},
onToolCallResultEvent({ event }) {
  controller.enqueue(
    encoder.encode(`data: ${JSON.stringify(event)}\n\n`)
  );
},
```

4. Display in UI (`components/chat.tsx`):

```typescript
const [toolCalls, setToolCalls] = useState([]);

// In agent.runAgent subscriber:
onToolCallStartEvent({ event }) {
  setToolCalls(prev => [...prev, event]);
},
```

### Customize Agent Behavior

Edit `app/agent.ts`:

```typescript
instructions: `
  You are a specialized assistant for [your use case].

  Guidelines:
  - Always be [characteristic]
  - When asked about [topic], [behavior]
  - Use [tone]
`,
```

### Change AI Model

```typescript
// Use GPT-4o mini for faster/cheaper responses
model: openai("gpt-4o-mini"),

// Use GPT-4 for more complex reasoning
model: openai("gpt-4"),

// Use different provider (requires additional setup)
model: anthropic("claude-3-5-sonnet-20241022"),
```

### Add Authentication

1. Install auth library:

```bash
pnpm add next-auth
```

2. Protect API route:

```typescript
import { getServerSession } from "next-auth";

export async function POST(req: NextRequest) {
  const session = await getServerSession();

  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }

  // ... rest of handler
}
```

### Add Message History Persistence

The LibSQL memory already persists conversations. To customize:

```typescript
import { Memory } from "@mastra/memory";
import { LibSQLStore } from "@mastra/libsql";

memory: new Memory({
  storage: new LibSQLStore({
    url: "file:./chat.db", // or remote database
    // Add options for retention, etc.
  }),
}),
```

## Debugging

### Enable Verbose Logging

Add to `app/agent.ts`:

```typescript
// Log all events
agent.on("*", (event) => {
  console.log("Agent event:", event);
});
```

### Inspect SSE Stream

```bash
curl -N http://localhost:3000/api/agent \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Hello"}],"threadId":"test"}'
```

### Check Database

```bash
sqlite3 chat.db
.tables
SELECT * FROM messages;
```

## Performance

### Optimize Streaming

- **Chunk size**: AG-UI handles optimal chunking
- **Buffer management**: Messages are buffered client-side
- **Network**: SSE automatically handles reconnection

### Scale Considerations

- **Database**: Move from file-based to hosted LibSQL for production
- **Rate limiting**: Add rate limiting to API route
- **Caching**: Consider caching for common queries

## Testing

### Test Agent Locally

```typescript
// Create test file: test-agent.ts
import { createAgent } from "./app/agent";

const agent = createAgent("test-thread");
agent.messages.push({
  id: "1",
  role: "user",
  content: "Hello!",
});

await agent.runAgent(
  {},
  {
    onTextMessageContentEvent({ event }) {
      process.stdout.write(event.delta);
    },
  }
);
```

Run: `tsx test-agent.ts`

## Deployment

### Environment Variables

Required:

- `OPENAI_API_KEY` - Your OpenAI API key

Optional:

- `DATABASE_URL` - Remote database URL
- Database auth credentials if using remote LibSQL

### Vercel Deployment

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy!

The template is optimized for Vercel with:

- Edge-compatible code
- Streaming responses
- Automatic SQLite persistence

## Troubleshooting

**"randomUUID is not defined"**

- Make sure you're using Node.js 18+ or latest browsers

**"Module not found: @ag-ui/client"**

- Run `pnpm install` to install dependencies

**"Database locked"**

- Close other connections to chat.db
- Consider using remote database for production

**Streaming not working**

- Check browser supports EventSource
- Verify SSE headers are correct
- Check for proxy/CDN buffering issues

## Resources

- [AG-UI Documentation](https://docs.ag-ui.com)
- [Mastra Documentation](https://mastra.ai/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [OpenAI API](https://platform.openai.com/docs)
