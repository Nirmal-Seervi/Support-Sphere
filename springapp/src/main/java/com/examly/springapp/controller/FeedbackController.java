package com.examly.springapp.controller;
<<<<<<< HEAD
 
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
=======

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
<<<<<<< HEAD
 
import com.examly.springapp.model.Feedback;
import com.examly.springapp.service.FeedbackService;
 
@RestController
public class FeedbackController {
 
    @Autowired
    FeedbackService feedbackService;
 
=======

import com.examly.springapp.model.Feedback;
import com.examly.springapp.service.FeedbackService;

@RestController
public class FeedbackController {

    @Autowired
    FeedbackService feedbackService;

    @PreAuthorize("hasRole('Client')")
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
    @PostMapping("api/feedback")
    public ResponseEntity<?> addFeedback(@RequestBody Feedback feedback){
        try {
            return new ResponseEntity<>(feedbackService.createFeedback(feedback),HttpStatusCode.valueOf(201));
<<<<<<< HEAD
           
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(409));
        }
 
    }
 
=======
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(409));
        }

    }

    
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
    @GetMapping("api/feedback")
    public ResponseEntity<?> getAllFeedbacks(){
        try {
            return new ResponseEntity<>(feedbackService.getAllFeedbacks(),HttpStatusCode.valueOf(200));
<<<<<<< HEAD
           
=======
            
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(400));
        }
    }
<<<<<<< HEAD
 
=======

    @PreAuthorize("hasAnyRole('Client','Manager')")
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
    @GetMapping("api/feedback/{feedbackId}")
    public ResponseEntity<?> getFeedbackById(@PathVariable long feedbackId){
        try {
            return new ResponseEntity<>(feedbackService.getFeedbackById(feedbackId),HttpStatusCode.valueOf(200));
<<<<<<< HEAD
           
=======
            
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
<<<<<<< HEAD
=======

    @PreAuthorize("hasRole('Client')")
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
    @DeleteMapping("api/feedback/{feedbackId}")
    public ResponseEntity<?> deleteFeedbackById(@PathVariable long feedbackId){
        try {
            return new ResponseEntity<>(feedbackService.deleteFeedback(feedbackId),HttpStatusCode.valueOf(200));
<<<<<<< HEAD
           
=======
            
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
<<<<<<< HEAD
=======

    @PreAuthorize("hasRole('Client')")
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
    @GetMapping("api/feedback/user/{userId}")
    public ResponseEntity<?> getFeedbackByUserId(@PathVariable long userId){
        try {
            return new ResponseEntity<>(feedbackService.getFeedbacksByUserId(userId),HttpStatusCode.valueOf(200));
<<<<<<< HEAD
           
=======
            
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
<<<<<<< HEAD
 
}
=======

}
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
