package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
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
    @PostMapping("/api/supportAgent") 
    public ResponseEntity<?> addSupportAgent(@RequestBody SupportAgent supportAgent) {
        try {
            System.out.println("check");
            return new ResponseEntity<>(supportAgentService.addSupportAgent(supportAgent), HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.CONFLICT);
        }
    }

   @PreAuthorize("hasAnyRole('MANAGER')")
    @GetMapping("/api/supportAgent/{agentId") 
    public ResponseEntity<SupportAgent> getSupportAgentById(@PathVariable Long agentId) {
        try {
            System.out.println("---------------------------------------");
            return new ResponseEntity<>(supportAgentService.getSupportAgentById(agentId), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PreAuthorize("hasAnyRole('CLIENT','MANAGER')")
    @GetMapping("/api/supportAgent")
    public ResponseEntity<List<SupportAgent>> getAllSupportAgent() {
        try {
            System.out.println("-------------------------------------");
            return new ResponseEntity<>(supportAgentService.getAllSupportAgents(), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @PreAuthorize("hasRole('MANAGER')")
    @GetMapping("/api/availableSupportAgent")
    public ResponseEntity<List<SupportAgent>>getAllAvailableSupportAgent() {
        try {
            System.out.println("-----------------------------------------------------------------------");
            return new ResponseEntity<>(supportAgentService.getAllAvailableSupportAgents(), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @PreAuthorize("hasRole('MANAGER')")
    @PutMapping("/api/supportAgent/{agentId") 
    public ResponseEntity<?> updateSupportAgent(@PathVariable Long agentId, @RequestBody SupportAgent supportAgent) {
        try {
            return new ResponseEntity<>(supportAgentService.updateSupportAgent(agentId, supportAgent), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PreAuthorize("hasRole('MANAGER')")
    @DeleteMapping("/api/supportAgent/{agentId") 
    public ResponseEntity<?> deleteSupportAgent(@PathVariable Long agentId) {
        try {
            return new ResponseEntity<>(supportAgentService.deleteSupportAgent(agentId), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}
