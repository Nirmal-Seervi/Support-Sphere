package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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
    public Ticket addTicket(Ticket ticket) {
        User user = userRepo.findById(ticket.getUser().getUserId()).orElse(null);
        SupportAgent agent = supportAgentRepo.findById(ticket.getSupportAgent().getAgentId()).orElse(null);
        if(user!=null && agent!=null){
            user.getTickets().add(ticket);
            userRepo.save(user);
            ticket.setUser(user);
            agent.getTickets().add(ticket);
            ticket.setSupportAgent(agent);
        }
        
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
        return ticketRepo.findByUser_UserId(userId);
    }

}
