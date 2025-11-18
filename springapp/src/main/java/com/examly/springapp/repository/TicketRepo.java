package com.examly.springapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examly.springapp.model.Ticket;

public interface TicketRepo extends JpaRepository<Ticket,Long>{

    List<Ticket> findBySuppoerAgent_AgentId(Long agentId);
    List<Ticket> findByUser_UserId(Long userId);
}
