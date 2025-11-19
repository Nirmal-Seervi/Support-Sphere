package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Ticket;
import com.examly.springapp.service.TicketService;

@RestController
public class TicketController {

    @Autowired
    TicketService ticketService;
    
    @PreAuthorize("hasRole('Client')")
    @PostMapping(path = "api/ticket",consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Ticket> addTicket(@RequestBody Ticket ticket){
        try {
            System.out.println("check");
            return new ResponseEntity<>(ticketService.addTicket(ticket),HttpStatusCode.valueOf(201));
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>(HttpStatusCode.valueOf(400));
            
        }
    }
    @GetMapping("api/ticket")
    public ResponseEntity<?> getAllTickets(){
        try {
            
            return new ResponseEntity<>( ticketService.getAllTickets(), HttpStatusCode.valueOf(200));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(400));
        }
    }
    @PreAuthorize("hasRole('Client')")
    @GetMapping("api/ticket/{ticketId}")
    public ResponseEntity<?> getTicketById(@PathVariable long ticketId){
        try {
            return new ResponseEntity<>( ticketService.getTicketById(ticketId),HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
    @PreAuthorize("hasAnyRole('Client','Manager')")
    @PutMapping("api/ticket/{ticketId}")
    public ResponseEntity<?> updateTicket(@PathVariable long ticketId,@RequestBody Ticket ticket){
        try {
            return new ResponseEntity<>( ticketService.updateTicket(ticketId, ticket), HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
    @PreAuthorize("hasRole('Client')")
    @DeleteMapping("api/ticket/{ticketId}")
    public ResponseEntity<?> deleteTicket(@PathVariable long ticketId){
        try {
            return new ResponseEntity<>( ticketService.deleteTicket(ticketId), HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
    @PreAuthorize("hasRole('Client')")
    @GetMapping("api/ticket/user/{userId}")
    public ResponseEntity<?> getTicketsUserId(@PathVariable long userId){
        try {
            return new ResponseEntity<>( ticketService.getTicketsByUserId(userId),HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
    @PreAuthorize("hasRole('Client')")
    @GetMapping("api/ticket/agent/{agentId}")
    public ResponseEntity<?> getTicketsAgentId(@PathVariable long agentId){
        try {
            return new ResponseEntity<>( ticketService.getTicketsByAgentId(agentId),HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }


}
