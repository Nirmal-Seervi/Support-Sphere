export interface FeedbackResponse {
  feedbackId: number;
  feedbackText: string;
  date: string;
  userId: number;
  username: string;
  agentId?: number;
  agentName?: string;
  ticketId: number;
  category: string;
  rating: number;
}
