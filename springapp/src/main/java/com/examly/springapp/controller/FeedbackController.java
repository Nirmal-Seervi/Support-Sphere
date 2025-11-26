package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.CreateFeedbackRequestDTO;
import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.FeedbackResponseDto;
import com.examly.springapp.service.FeedbackService;

@RestController
public class FeedbackController {

    @Autowired
    FeedbackService feedbackService;

   @PreAuthorize("hasRole('CLIENT')")
    @PostMapping("api/feedback")
    public ResponseEntity<FeedbackResponseDto> submitFeedback(
             @RequestBody CreateFeedbackRequestDTO request,
            @RequestParam(value = "userId", required = true) Long userId) {
                System.out.println(userId);

        FeedbackResponseDto response = feedbackService.createFeedback(request, userId);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("api/feedback")
    @PreAuthorize("hasAnyRole('CLIENT','MANAGER')")
    public ResponseEntity<List<FeedbackResponseDto>> getMyFeedbacks(@RequestParam(value = "userId", required = true) Long userId) {
        System.out.println("-----------------------------------------------");
        return ResponseEntity.ok(feedbackService.getMyFeedbacks(userId));
    }

    @GetMapping("api/feedbacks")
    @PreAuthorize("hasAnyRole('MANAGER')")
    public ResponseEntity<List<Feedback>> getAllFeedbacks() {
        System.out.println("-----------------------------------------------");
        return ResponseEntity.ok(feedbackService.getAllFeedbacks());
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
    @DeleteMapping("api/feedback/{feedbackId}")
    public ResponseEntity<?> deleteFeedbackById(@PathVariable long feedbackId){
        try {
            return new ResponseEntity<>(feedbackService.deleteFeedback(feedbackId),HttpStatusCode.valueOf(200));
            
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
 

}
