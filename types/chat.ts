export type ChatRole = "user" | "assistant" | "system";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
};

export type ChatRequest = {
  message: string;
  history?: Array<Pick<ChatMessage, "role" | "content">>;
};

export type ChatResponse = {
  reply: string;
};
