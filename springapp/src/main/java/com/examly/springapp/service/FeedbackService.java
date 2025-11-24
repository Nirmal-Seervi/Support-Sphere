package com.examly.springapp.service;

import java.util.List;

import com.examly.springapp.model.CreateFeedbackRequestDTO;
import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.FeedbackResponseDto;

public interface FeedbackService {

    public FeedbackResponseDto createFeedback(CreateFeedbackRequestDTO request, Long userId);
    public Feedback getFeedbackById(Long feedbackId);
    List<FeedbackResponseDto> getMyFeedbacks(Long userId);
    public Feedback deleteFeedback(Long feedbackId);
    public List<Feedback> getFeedbacksByUserId(Long userId);
    public List<Feedback> getAllFeedbacks();
 
}
