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

  apiUrl="https://8080-fcaabbeabcdaffaebfdceacdebbafcfdecbeccfa.premiumproject.examly.io"

  constructor(private httpClient:HttpClient) { }


  sendFeedback(feedback:Feedback):Observable<Feedback>{
    return this.httpClient.post<Feedback>(this.apiUrl+"/api/feedback",feedback);
  }

  getAllFeedbacksByUserId(userId:number):Observable<Feedback[]>{
    return this.httpClient.get<Feedback[]>(this.apiUrl+"/api/feedback"+"/"+userId);
  }
  deleteFeedback(feedbackId:number):Observable<void>{
    return this.httpClient.delete<void>(this.apiUrl+"/api/feedback"+"/"+feedbackId);
  }
  getFeedbacks():Observable<Feedback[]>{
    return this.httpClient.get<Feedback[]>(this.apiUrl+"/api/feedback");
  }


  
}
