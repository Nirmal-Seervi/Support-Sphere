package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Feedback;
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
    public Feedback createFeedback(Feedback feedback) {

        User user = userRepo.findById(feedback.getUser().getUserId()).orElse(null);
        Ticket ticket = ticketRepo.findById(feedback.getTicket().getTicketId()).orElse(null);
        SupportAgent agent = supportAgentRepo.findById(feedback.getSupportAgent().getAgentId()).orElse(null);

        if(user!=null && ticket!=null && agent!=null){
            user.getFeedbacks().add(feedback);
            ticket.getFeedbacks().add(feedback);
            agent.getFeedbacks().add(feedback);
            userRepo.save(user);
            ticketRepo.save(ticket);
            supportAgentRepo.save(agent);
            feedback.setUser(user);
            feedback.setTicket(ticket);
            feedback.setSupportAgent(agent);
        }
        return feedbackRepo.save(feedback);

        
    }

    @Override
    public Feedback getFeedbackById(Long feedbackId) {
       return feedbackRepo.findById(feedbackId).orElse(null);
    }

    @Override
    public List<Feedback> getAllFeedbacks() {
        return feedbackRepo.findAll();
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
<<<<<<< HEAD
        return feedbackRepo.findByUser_UserId(userId);
=======
        User user = userRepo.findById(userId).orElse(null);
        if(user!=null){
            return user.getFeedbacks();
        }
        return  null;
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
    }

}
