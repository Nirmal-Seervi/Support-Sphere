package com.examly.springapp.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.CreateFeedbackRequestDTO;
import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.FeedbackResponseDto;
import com.examly.springapp.model.SupportAgent;
import com.examly.springapp.model.Ticket;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.FeedbackRepo;
import com.examly.springapp.repository.SupportAgentRepo;
import com.examly.springapp.repository.TicketRepo;
import com.examly.springapp.repository.UserRepo;

@Service
public class FeedbackServiceImpl implements FeedbackService{

    @Autowired
    FeedbackRepo feedbackRepo;

    @Autowired
    UserRepo userRepo;

    @Autowired
    TicketRepo ticketRepo;

    @Autowired
    SupportAgentRepo supportAgentRepo;

    @Override
    public FeedbackResponseDto createFeedback(CreateFeedbackRequestDTO request, Long userId) {
        User user = userRepo.findById(userId).orElse(null);

        Ticket ticket = ticketRepo.findById(request.getTicketId()).orElse(null);

        Feedback feedback = new Feedback();
        feedback.setFeedbackText(request.getFeedbackText());
        feedback.setCategory(request.getCategory());
        feedback.setRating(request.getRating());
        feedback.setDate(LocalDate.now());
        feedback.setUser(user);
        feedback.setTicket(ticket);

        if (request.getAgentId() != null) {
            SupportAgent agent = supportAgentRepo.findById(request.getAgentId()).orElse(null);
            feedback.setSupportAgent(agent);
        }

        feedback = feedbackRepo.save(feedback);
        return new FeedbackResponseDto(feedback);
    }

        @Override
    public List<FeedbackResponseDto> getMyFeedbacks(Long userId) {
        return feedbackRepo.findByUser_UserId(userId)
                .stream()
                .map(FeedbackResponseDto::new)
                .toList();
    }

    

    @Override
    public Feedback getFeedbackById(Long feedbackId) {
        return feedbackRepo.findById(feedbackId).orElse(null);
    }

    @Override
    public Feedback deleteFeedback(Long feedbackId) {
       Feedback dFeedback = getFeedbackById(feedbackId);
       if(dFeedback !=null){
        feedbackRepo.delete(dFeedback);
        return dFeedback;
       }
       return null;
    }

    @Override
    public List<Feedback> getFeedbacksByUserId(Long userId) {
        User user = userRepo.findById(userId).orElse(null);
        if(user!=null){
            return user.getFeedbacks();
        }
        return  null;
    }

    @Override
    public List<Feedback> getAllFeedbacks() {
        return feedbackRepo.findAll();
    }
}



