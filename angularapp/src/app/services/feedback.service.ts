import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Feedback } from '../models/feedback.model';
import { CreateFeedbackRequest } from '../models/create-feedback-request';
import { FeedbackResponse } from '../models/feedback-response';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  apiUrl="https://8080-cdaecdfcccaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io"

  constructor(private httpClient:HttpClient) { }


  submitFeedback(feedback: CreateFeedbackRequest, userId: number): Observable<FeedbackResponse> {
    console.log("hiii")
    console.log(feedback)
    return this.httpClient.post<FeedbackResponse>(`${this.apiUrl}/api/feedback?userId=${userId}`, feedback);
    
  }

  getAllFeedbacksByUserId(userId: number): Observable<FeedbackResponse[]> {
    console.log("jiii")
    return this.httpClient.get<FeedbackResponse[]>(`${this.apiUrl}/api/feedback?userId=${userId}`);
  }

  

  deleteFeedback(feedbackId:number):Observable<void>{
    return this.httpClient.delete<void>(this.apiUrl+"/api/feedback"+"/"+feedbackId);
  }



  getAllFeedbacks(): Observable<Feedback[]> {
    return this.httpClient.get<Feedback[]>(this.apiUrl+"/api/feedbacks");
  }


  
}
