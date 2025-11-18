package com.examly.springapp.exceptions;

public class AgentDeletionException extends RuntimeException{
    public AgentDeletionException(String msg){
        super(msg);
    }
}
