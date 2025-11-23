package com.examly.springapp.service;

import java.util.List;

import com.examly.springapp.model.Ticket;

public interface TicketService {

    public Ticket addTicket(Ticket ticket,Long userId);
    public Ticket getTicketById(Long ticketId);
    public List<Ticket> getAllTickets();
    public Ticket updateTicket(Long ticketId,Ticket ticket);
    public Ticket deleteTicket(Long ticketId);
    public List<Ticket> getTicketsByAgentId(Long agentId);
    public List<Ticket> getTicketsByUserId(Long userId);
    public Ticket assignAgent(Long agentId,Long TicketId);
}
