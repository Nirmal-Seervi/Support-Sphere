package com.examly.springapp.service;

import java.util.List;

import com.examly.springapp.model.SupportAgent;

public interface SupportAgentService {

    public SupportAgent addSupportAgent(SupportAgent supportAgent);
    public SupportAgent getSupportAgentById(Long agentId);
    public List<SupportAgent> getAllSupportAgents();
    public SupportAgent updateSupportAgent(Long agentId,SupportAgent supportAgent);
    public SupportAgent deleteSupportAgent(Long agentId);
    public List<SupportAgent> getAllAvailableSupportAgents();

}
