package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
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
    
   @PreAuthorize("hasRole('CLIENT')")
    @PostMapping("api/ticket/user/{userId}")
    public ResponseEntity<Ticket> addTicket(@RequestBody Ticket ticket,@PathVariable Long userId){
        try {
            System.out.println(userId);
            return new ResponseEntity<>(ticketService.addTicket(ticket,userId),HttpStatusCode.valueOf(201));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(400));
            
        }
    }
    @GetMapping("api/ticket")
    @PreAuthorize("hasAnyRole('CLIENT','MANAGER')")
    public ResponseEntity<?> getAllTickets(){
        try {
            System.out.println("what happend");
            return new ResponseEntity<>( ticketService.getAllTickets(), HttpStatusCode.valueOf(200));
            
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(400));
        }
    }
   @PreAuthorize("hasRole('CLIENT')")
    @GetMapping("api/ticket/{ticketId}")
    public ResponseEntity<?> getTicketById(@PathVariable Long ticketId){
        try {
            return new ResponseEntity<>( ticketService.getTicketById(ticketId),HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
    @PreAuthorize("hasAnyRole('CLIENT','MANAGER')")
    @PutMapping("api/ticket/{ticketId}")
    public ResponseEntity<?> updateTicket(@PathVariable Long ticketId,@RequestBody Ticket ticket){
        try {
            return new ResponseEntity<>( ticketService.updateTicket(ticketId, ticket), HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
    @PreAuthorize("hasAnyRole('CLIENT','MANAGER')")
    @DeleteMapping("api/ticket/{ticketId}")
    public ResponseEntity<?> deleteTicket(@PathVariable Long ticketId){
        try {
            return new ResponseEntity<>( ticketService.deleteTicket(ticketId), HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
   @PreAuthorize("hasRole('CLIENT')")
    @GetMapping("api/ticket/user/{userId}")
    public ResponseEntity<?> getTicketsUserId(@PathVariable Long userId){
        try {
            System.out.println("I am here");

            return new ResponseEntity<>( ticketService.getTicketsByUserId(userId),HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            System.out.println("error");
            
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
    @PreAuthorize("hasRole('CLIENT')")
    @GetMapping("api/ticket/agent/{agentId}")
    public ResponseEntity<?> getTicketsAgentId(@PathVariable Long agentId){
        try {
            return new ResponseEntity<>( ticketService.getTicketsByAgentId(agentId),HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }

    @PreAuthorize("hasRole('MANAGER')")
    @PutMapping("api/ticket/assignAgent/{ticketId}/{agentId}")
    public ResponseEntity<?> assignAgent(@PathVariable Long ticketId,@PathVariable Long agentId){
        try {
            System.out.println(ticketId);
            System.out.println(agentId);
            return new ResponseEntity<>(ticketService.assignAgent(agentId, ticketId),HttpStatusCode.valueOf(200));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }


}
