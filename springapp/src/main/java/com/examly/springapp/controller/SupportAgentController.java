package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.SupportAgent;

import com.examly.springapp.service.SupportAgentService;

@RestController
public class SupportAgentController {

    @Autowired
    SupportAgentService supportAgentService;

    @PreAuthorize("hasRole('MANAGER')")
    @PostMapping("api/supportAgent")
    public ResponseEntity<?> addSupportAgent(@RequestBody SupportAgent supportAgent){
        try {
            return new ResponseEntity<>(supportAgentService.addSupportAgent(supportAgent),HttpStatusCode.valueOf(201));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(409));
        }
    }

    @PreAuthorize("hasAnyRole('CLIENT','MANAGER')")
    @GetMapping("api/supportAgent/{agentId}")
    public ResponseEntity<SupportAgent> getSupportAgentById(@PathVariable long agentId){
        try {
            return new ResponseEntity<>(supportAgentService.getSupportAgentById(agentId),HttpStatusCode.valueOf(200));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }

    @PreAuthorize("hasRole('MANAGER')")
    @GetMapping("api/supportAgent")
    public ResponseEntity<?> getAllSupportAgent(){
        try {
            return new ResponseEntity<>(supportAgentService.getAllSupportAgents(),HttpStatusCode.valueOf(200));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(400));
        }
    }

    @PreAuthorize("hasRole('MANAGER')")
    @PutMapping("api/supportAgent/{agentId}")
    public ResponseEntity<?> updateSupportAgent(@PathVariable long agentId,@RequestBody SupportAgent supportAgent){
        try {
            return new ResponseEntity<>(supportAgentService.updateSupportAgent(agentId,supportAgent),HttpStatusCode.valueOf(200));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }

    @PreAuthorize("hasRole('MANAGER')")
    @DeleteMapping("api/supportAgent/{agentId}")
    public ResponseEntity<?> deleteSupportAgent(@PathVariable long agentId){
        try {
            return new ResponseEntity<>(supportAgentService.deleteSupportAgent(agentId),HttpStatusCode.valueOf(200));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
    




    
    


    




}
