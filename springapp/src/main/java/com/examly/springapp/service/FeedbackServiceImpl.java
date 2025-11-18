package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.FeedbackRepo;
import com.examly.springapp.repository.UserRepo;

@Service
public class FeedbackServiceImpl implements FeedbackService{

    @Autowired
    FeedbackRepo feedbackRepo;

    @Autowired
    UserRepo userRepo;

    @Override
    public Feedback createFeedback(Feedback feedback) {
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
        User user = userRepo.findById(userId).orElse(null);
        if(user!=null){
            return user.getFeedbacks();
        }
        return  null;
    }

}
