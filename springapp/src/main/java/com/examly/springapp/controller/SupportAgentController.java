package com.examly.springapp.controller;
<<<<<<< HEAD
 
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
=======

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
<<<<<<< HEAD
import org.springframework.web.bind.annotation.RestController;
import com.examly.springapp.model.SupportAgent;
import com.examly.springapp.service.SupportAgentService;
 
@RestController
public class SupportAgentController {
 
    @Autowired
    SupportAgentService supportAgentService;
   
    @PostMapping("api/supportAgent")
    public ResponseEntity<?> addSupportAgent(@RequestBody SupportAgent supportAgent){
        try {
            return new ResponseEntity<>(supportAgentService.addSupportAgent(supportAgent),HttpStatusCode.valueOf(201));
           
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(409));
        }
    }
 
    @GetMapping("api/supportAgent/{agentId}")
    public ResponseEntity<SupportAgent> getSupportAgentById(@PathVariable long agentId){
        try {
            return new ResponseEntity<>(supportAgentService.getSupportAgentById(agentId),HttpStatusCode.valueOf(200));
           
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
 
    @GetMapping("api/supportAgent")
    public ResponseEntity<?> getAllSupportAgent(){
        try {
            return new ResponseEntity<>(supportAgentService.getAllSupportAgent(),HttpStatusCode.valueOf(200));
           
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(400));
        }
    }
 
    @PutMapping("api/supportAgent/{agentId}")
    public ResponseEntity<?> updateSupportAgent(@PathVariable long agentId,@RequestBody SupportAgent supportAgent){
        try {
            return new ResponseEntity<>(supportAgentService.updateSupportAgent(agentId,supportAgent),HttpStatusCode.valueOf(200));
           
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
    @DeleteMapping("api/supportAgent/{agentId}")
    public ResponseEntity<?> deleteSupportAgent(@PathVariable long agentId){
        try {
            return new ResponseEntity<>(supportAgentService.deleteSupportAgent(agentId),HttpStatusCode.valueOf(200));
           
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatusCode.valueOf(404));
        }
    }
}
=======
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.SupportAgent;

import com.examly.springapp.service.SupportAgentService;

// @RestController
// public class SupportAgentController {

//     @Autowired
//     SupportAgentService supportAgentService;

//     @PreAuthorize("hasRole('MANAGER')")
//     @PostMapping("api/supportAgent")
//     public ResponseEntity<?> addSupportAgent(@RequestBody SupportAgent supportAgent){
//         try {
//             return new ResponseEntity<>(supportAgentService.addSupportAgent(supportAgent),HttpStatusCode.valueOf(201));
            
//         } catch (Exception e) {
//             return new ResponseEntity<>(HttpStatusCode.valueOf(409));
//         }
//     }

//     @PreAuthorize("hasAnyRole('Client','MANAGER')")
//     @GetMapping("api/supportAgent/{agentId}")
//     public ResponseEntity<SupportAgent> getSupportAgentById(@PathVariable long agentId){
//         try {
//             return new ResponseEntity<>(supportAgentService.getSupportAgentById(agentId),HttpStatusCode.valueOf(200));
            
//         } catch (Exception e) {
//             return new ResponseEntity<>(HttpStatusCode.valueOf(404));
//         }
//     }

//     @PreAuthorize("hasRole('MANAGER')")
//     @GetMapping("api/supportAgent")
//     public ResponseEntity<?> getAllSupportAgent(){
//         try {
//             return new ResponseEntity<>(supportAgentService.getAllSupportAgents(),HttpStatusCode.valueOf(200));
            
//         } catch (Exception e) {
//             return new ResponseEntity<>(HttpStatusCode.valueOf(400));
//         }
//     }

//     @PreAuthorize("hasRole('MANAGER')")
//     @PutMapping("api/supportAgent/{agentId}")
//     public ResponseEntity<?> updateSupportAgent(@PathVariable long agentId,@RequestBody SupportAgent supportAgent){
//         try {
//             return new ResponseEntity<>(supportAgentService.updateSupportAgent(agentId,supportAgent),HttpStatusCode.valueOf(200));
            
//         } catch (Exception e) {
//             return new ResponseEntity<>(HttpStatusCode.valueOf(404));
//         }
//     }

//     @PreAuthorize("hasRole('MANAGER')")
//     @DeleteMapping("api/supportAgent/{agentId}")
//     public ResponseEntity<?> deleteSupportAgent(@PathVariable long agentId){
//         try {
//             return new ResponseEntity<>(supportAgentService.deleteSupportAgent(agentId),HttpStatusCode.valueOf(200));
            
//         } catch (Exception e) {
//             return new ResponseEntity<>(HttpStatusCode.valueOf(404));
//         }
//     }
// }

@RestController
@RequestMapping("/api/supportAgent") // optional common base
public class SupportAgentController {

    @Autowired
    SupportAgentService supportAgentService;

    @PreAuthorize("hasRole('MANAGER')")
    @PostMapping
    public ResponseEntity<?> addSupportAgent(@RequestBody SupportAgent supportAgent) {
        try {
            return new ResponseEntity<>(supportAgentService.addSupportAgent(supportAgent), HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.CONFLICT);
        }
    }

    @PreAuthorize("hasAnyRole('CLIENT','MANAGER')")
    @GetMapping("/{agentId}")
    public ResponseEntity<SupportAgent> getSupportAgentById(@PathVariable long agentId) {
        try {
            return new ResponseEntity<>(supportAgentService.getSupportAgentById(agentId), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PreAuthorize("hasRole('MANAGER')")
    @GetMapping
    public ResponseEntity<?> getAllSupportAgent() {
        try {
            return new ResponseEntity<>(supportAgentService.getAllSupportAgents(), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @PreAuthorize("hasRole('MANAGER')")
    @PutMapping("/{agentId}")
    public ResponseEntity<?> updateSupportAgent(@PathVariable long agentId, @RequestBody SupportAgent supportAgent) {
        try {
            return new ResponseEntity<>(supportAgentService.updateSupportAgent(agentId, supportAgent), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PreAuthorize("hasRole('MANAGER')")
    @DeleteMapping("/{agentId}")
    public ResponseEntity<?> deleteSupportAgent(@PathVariable long agentId) {
        try {
            return new ResponseEntity<>(supportAgentService.deleteSupportAgent(agentId), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}
>>>>>>> 468191c823afad2ecde018748aa25c54410b08e2
