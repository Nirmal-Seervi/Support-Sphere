package com.examly.springapp.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.SupportAgent;
import com.examly.springapp.model.Ticket;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.SupportAgentRepo;
import com.examly.springapp.repository.TicketRepo;
import com.examly.springapp.repository.UserRepo;

@Service
public class TicketServiceImpl implements TicketService{

    @Autowired
    TicketRepo ticketRepo;

    @Autowired
    UserRepo userRepo;

    @Autowired
    SupportAgentRepo supportAgentRepo;

    @Override
    public Ticket addTicket(Ticket ticket,Long userId) {
    // Resolve and validate required user
    User user = null;
        user = userRepo.findById(userId).orElse(null);
    if (user == null) {
        throw new IllegalArgumentException("User not found or userId is missing");
    }

    // Resolve optional agent (keep NULL if not provided or not found)
    if (ticket.getSupportAgent() != null && ticket.getSupportAgent().getAgentId() != null) {
        SupportAgent agent = supportAgentRepo.findById(ticket.getSupportAgent().getAgentId()).orElse(null);
        ticket.setSupportAgent(agent); // will be null if not found
    } else {
        // Explicitly ensure null if not provided
        ticket.setSupportAgent(null);
    }

    // Set server-side defaults only if missing
    if (ticket.getCreatedDate() == null) {
        ticket.setCreatedDate(LocalDate.now());
    }
    if (ticket.getStatus() == null || ticket.getStatus().isBlank()) {
        ticket.setStatus("NEW");
    }
    // New tickets typically not satisfied yet; only set if not already set
    // (assuming `boolean satisfied` defaults false in entity)
    // ticket.setSatisfied(false);

    // Maintain bidirectional relationship (if you keep it)
    user.getTickets().add(ticket);
    ticket.setUser(user);

    return ticketRepo.save(ticket);
}



    @Override
    public Ticket getTicketById(Long ticketId) {
        return ticketRepo.findById(ticketId).orElse(null);
    }

    @Override
    public List<Ticket> getAllTickets() {
        return ticketRepo.findAll();
    }

    @Override
    public Ticket updateTicket(Long ticketId, Ticket ticket) {
       Ticket  oldTicket = ticketRepo.findById(ticketId).orElse(null);
       if(oldTicket!=null){
        oldTicket.setTitle(ticket.getTitle());
        oldTicket.setDescription(ticket.getDescription());
        oldTicket.setPriority(ticket.getPriority());
        oldTicket.setStatus(ticket.getStatus());
        oldTicket.setCreatedDate(ticket.getCreatedDate());
        oldTicket.setResolutionDate(ticket.getResolutionDate());
        oldTicket.setIssueCategory(ticket.getIssueCategory());
        oldTicket.setResolutionSummary(ticket.getResolutionSummary());
        oldTicket.setSatisfied(ticket.isSatisfied());
        oldTicket.setUser(ticket.getUser());
        oldTicket.setSupportAgent(ticket.getSupportAgent());
        oldTicket.setFeedbacks(ticket.getFeedbacks());
        return ticketRepo.save(oldTicket);
        
       }

       return null;
    }

    @Override
    public Ticket deleteTicket(Long ticketId) {

        Ticket ticket = ticketRepo.findById(ticketId).orElse(null);
        if(ticket !=null)
        {
            ticketRepo.delete(ticket);
            return ticket;
        }
        return null;
    }

    @Override
    public List<Ticket> getTicketsByAgentId(Long agentId) {
        return ticketRepo.findBySupportAgent_AgentId(agentId);
    }

    @Override
    public List<Ticket> getTicketsByUserId(Long userId) {
        User user = userRepo.findById(userId).orElse(null);
        if(user!=null){
            return user.getTickets();
        }
        return  null;
    }


    @Override
    public Ticket assignAgent(Long agentId, Long ticketId) {
        SupportAgent a=supportAgentRepo.findById(agentId).orElse(null);
        Ticket t=ticketRepo.findById(ticketId).orElse(null);
        if(a!=null && t!=null){
            t.setSupportAgent(a);
            a.setStatus("Inactive");
            supportAgentRepo.save(a);
            t.setStatus("Open");
            return ticketRepo.save(t);
        }
        return null;
    }

}
