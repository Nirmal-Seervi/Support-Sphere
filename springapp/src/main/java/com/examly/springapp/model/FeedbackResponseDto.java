package com.examly.springapp.model;

import java.time.LocalDate;

public class FeedbackResponseDto {
    private Long feedbackId;
    private String feedbackText;
    private LocalDate date;
    private Long userId;
    private String username;
    private Long agentId;
    private String agentName;
    private Long ticketId;
    private String category;
    private int rating;

    public FeedbackResponseDto(Feedback f) {
        this.feedbackId = f.getFeedbackId();
        this.feedbackText = f.getFeedbackText();
        this.date = f.getDate();
        this.category = f.getCategory();
        this.rating = f.getRating();
        this.ticketId = f.getTicket() != null ? f.getTicket().getTicketId() : null;
        this.userId = f.getUser() != null ? f.getUser().getUserId() : null;
        this.username = f.getUser() != null ? f.getUser().getUsername() : null;
        this.agentId = f.getSupportAgent() != null ? f.getSupportAgent().getAgentId() : null;
        this.agentName = f.getSupportAgent() != null ? f.getSupportAgent().getName() : null;
    }

    public Long getFeedbackId() {
        return feedbackId;
    }

    public void setFeedbackId(Long feedbackId) {
        this.feedbackId = feedbackId;
    }

    public String getFeedbackText() {
        return feedbackText;
    }

    public void setFeedbackText(String feedbackText) {
        this.feedbackText = feedbackText;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public Long getAgentId() {
        return agentId;
    }

    public void setAgentId(Long agentId) {
        this.agentId = agentId;
    }

    public String getAgentName() {
        return agentName;
    }

    public void setAgentName(String agentName) {
        this.agentName = agentName;
    }

    public Long getTicketId() {
        return ticketId;
    }

    public void setTicketId(Long ticketId) {
        this.ticketId = ticketId;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public int getRating() {
        return rating;
    }

    public void setRating(int rating) {
        this.rating = rating;
    }

    

}
