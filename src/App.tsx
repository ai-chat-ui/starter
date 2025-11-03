import { ChatPanel, AgentClient } from "@ai-chat-ui/react";
import "@ai-chat-ui/react/styles.css";

function App() {
  return (
    <div className="h-screen w-screen bg-background">
      <AgentClient agentUrl="http://localhost:3000/api/chat">
        <ChatPanel />
      </AgentClient>
    </div>
  );
}

export default App;
