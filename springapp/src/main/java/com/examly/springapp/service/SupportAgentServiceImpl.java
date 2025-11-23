package com.examly.springapp.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.SupportAgent;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.SupportAgentRepo;
import com.examly.springapp.repository.UserRepo;

@Service
public class SupportAgentServiceImpl  implements SupportAgentService{

    @Autowired
    SupportAgentRepo supportAgentRepo;

    @Override
    public SupportAgent addSupportAgent(SupportAgent supportAgent) {

        return supportAgentRepo.save(supportAgent); 
    }
    
    @Override
    public SupportAgent getSupportAgentById(Long agentId) {
        return supportAgentRepo.findById(agentId).orElse(null);
    }

    @Override
    public List<SupportAgent> getAllSupportAgents() {
        return supportAgentRepo.findAll();
    }

    @Override
    public SupportAgent updateSupportAgent(Long agentId, SupportAgent supportAgent) {
        
       SupportAgent oldagent = supportAgentRepo.findById(agentId).orElse(null);
       if(oldagent != null)
       {
            oldagent.setName(supportAgent.getName());
            oldagent.setEmail(supportAgent.getEmail());
            oldagent.setPhone(supportAgent.getPhone());
            oldagent.setExpertise(supportAgent.getExpertise());
            oldagent.setExperience(supportAgent.getExperience());
            oldagent.setStatus(supportAgent.getStatus());
            oldagent.setAddedDate(supportAgent.getAddedDate());
            oldagent.setProfile(supportAgent.getProfile());
            oldagent.setShiftTiming(supportAgent.getShiftTiming());
            oldagent.setRemarks(supportAgent.getRemarks());
            oldagent.setTickets(supportAgent.getTickets());
            oldagent.setFeedbacks(supportAgent.getFeedbacks());
            return supportAgentRepo.save(oldagent);
       } 
       return null;
    }

    @Override
    public SupportAgent deleteSupportAgent(Long agentId) {
       SupportAgent agent = supportAgentRepo.findById(agentId).orElse(null);
       if(agent != null)
       {
            supportAgentRepo.delete(agent);
            return agent;
       }
       return null;
    }

    @Override
    public List<SupportAgent> getAllAvailableSupportAgents() {
        List<SupportAgent> availableAgents = new ArrayList<>();
        List<SupportAgent> allAgents = supportAgentRepo.findAll();
        for(SupportAgent sa : allAgents){
            if(sa.getStatus().equals("Active")){
                availableAgents.add(sa);
            }
        } 
        return availableAgents;
    }

}
