package com.examly.springapp.model;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.OneToMany;







@Entity
public class SupportAgent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private long agentId;
    private String name;
    private String email;
    private String phone;
    private String expertise;
    private String experience ;


    @Column(nullable = false)
    private String status;
    private LocalDate addedDate;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String profile;
    private String shiftTiming;
    private String remarks;


    
    @OneToMany(mappedBy = "supportAgent")
    @JsonIgnore
   private List<Ticket> tickets = new ArrayList<>();

   
    @OneToMany(mappedBy = "supportAgent", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Feedback> feedbacks = new ArrayList<>();

    
    public long getAgentId() {
        return agentId;
    }
    public void setAgentId(long agentId) {
        this.agentId = agentId;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }
    public String getPhone() {
        return phone;
    }
    public void setPhone(String phone) {
        this.phone = phone;
    }
    public String getExpertise() {
        return expertise;
    }
    public void setExpertise(String expertise) {
        this.expertise = expertise;
    }
    public String getExperience() {
        return experience;
    }
    public void setExperience(String experience) {
        this.experience = experience;
    }
    public String getStatus() {
        return status;
    }
    public void setStatus(String status) {
        this.status = status;
    }
    public LocalDate getAddedDate() {
        return addedDate;
    }
    public void setAddedDate(LocalDate addedDate) {
        this.addedDate = addedDate;
    }
    public String getProfile() {
        return profile;
    }
    public void setProfile(String profile) {
        this.profile = profile;
    }
    public String getShiftTiming() {
        return shiftTiming;
    }
    public void setShiftTiming(String shiftTiming) {
        this.shiftTiming = shiftTiming;
    }
    public String getRemarks() {
        return remarks;
    }
    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }
    public SupportAgent() {
    }
    public List<Ticket> getTickets() {
        return tickets;
    }
    public void setTickets(List<Ticket> tickets) {
        this.tickets = tickets;
    }
    public List<Feedback> getFeedbacks() {
        return feedbacks;
    }
    public void setFeedbacks(List<Feedback> feedbacks) {
        this.feedbacks = feedbacks;
    }
    



    


    




}
