package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Feedback;
import com.examly.springapp.service.FeedbackService;

@RestController
public class FeedbackController {

    @Autowired
    FeedbackService feedbackService;

    @PreAuthorize("hasRole('CLIENT')")
    @PostMapping("api/feedback")
    public ResponseEntity<?> addFeedback(@RequestBody Feedback feedback){
        try {
            return new ResponseEntity<>(feedbackService.createFeedback(feedback),HttpStatusCode.valueOf(201));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(409));
        }

    }

    
    @GetMapping("api/feedback")
    @PreAuthorize("hasAnyRole('CLIENT','MANAGER')")
    public ResponseEntity<?> getAllFeedbacks(){
        try {
            return new ResponseEntity<>(feedbackService.getAllFeedbacks(),HttpStatusCode.valueOf(200));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(400));
        }
    }

    @PreAuthorize("hasAnyRole('CLIENT','MANAGER')")
    @GetMapping("api/feedback/{feedbackId}")
    public ResponseEntity<?> getFeedbackById(@PathVariable long feedbackId){
        try {
            return new ResponseEntity<>(feedbackService.getFeedbackById(feedbackId),HttpStatusCode.valueOf(200));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }

    @PreAuthorize("hasRole('CLIENT')")
    @GetMapping("api/feedback/user/{userId}")
    public ResponseEntity<?> getFeedbackByUserId(@PathVariable long userId){
        try {
            return new ResponseEntity<>(feedbackService.getFeedbacksByUserId(userId),HttpStatusCode.valueOf(200));
           
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
 

    @PreAuthorize("hasRole('CLIENT')")
    @DeleteMapping("api/feedback/{feedbackId}")
    public ResponseEntity<?> deleteFeedbackById(@PathVariable long feedbackId){
        try {
            return new ResponseEntity<>(feedbackService.deleteFeedback(feedbackId),HttpStatusCode.valueOf(200));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    

}
}
