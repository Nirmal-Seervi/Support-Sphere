export interface CreateFeedbackRequest {
  feedbackText: string;
  category: string;
  rating: number;
  ticketId: number;
  agentId?: number;
}
