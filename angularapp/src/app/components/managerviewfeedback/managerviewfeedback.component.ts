import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FeedbackResponse } from 'src/app/models/feedback-response';
import { Feedback } from 'src/app/models/feedback.model';
import { FeedbackService } from 'src/app/services/feedback.service';

@Component({
  selector: 'app-managerviewfeedback',
  templateUrl: './managerviewfeedback.component.html',
  styleUrls: ['./managerviewfeedback.component.css']
})
export class ManagerviewfeedbackComponent implements OnInit {
  feedBacks:Feedback[]=[]
  filteredFeedBacks:Feedback[]=[]
  selectedFilter:string='All'
  category=['All','Product','Service','Support']

  constructor(private service:FeedbackService,private route:ActivatedRoute){}
  ngOnInit(): void {
    this.service.getAllFeedbacks().subscribe(data=>{
      console.log(data)
      this.filteredFeedBacks=data
      this.feedBacks=data
    })
  }


  filterByCategory(){
    if(this.selectedFilter==='All')
    this.filteredFeedBacks=this.feedBacks
    else{
      this.filteredFeedBacks=this.feedBacks.filter(p=>p.category===this.selectedFilter)
  }

  }



  // In your component class
showModal = false;
modalType: 'user' | 'ticket' | 'agent' = 'user';
selectedData: any = null;
modalTitle = '';

openDetailModal(type: 'user' | 'ticket' | 'agent', data: any) {
  this.modalType = type;
  this.selectedData = data;

  switch (type) {
    case 'user':
      this.modalTitle = `User Details - ${data.username}`;
      break;
    case 'ticket':
      this.modalTitle = `Ticket #${data.ticketId} - ${data.title}`;
      break;
    case 'agent':
      this.modalTitle = `Agent - ${data.name}`;
      break;
  }

  this.showModal = true;
}

closeModal() {
  this.showModal = false;
  this.selectedData = null;
}
// Pagination properties
currentPage: number = 0;
pageSize: number = 5;

get totalPages(): number {
  return Math.ceil(this.filteredFeedBacks.length / this.pageSize);
}

get paginatedFeedbacks(): any[] {
  const startIndex = this.currentPage * this.pageSize;
  const endIndex = Math.min(startIndex + this.pageSize, this.filteredFeedBacks.length);
  return this.filteredFeedBacks.slice(startIndex, endIndex);
}

// Pagination methods
previousPage(): void {
  if (this.currentPage > 0) {
    this.currentPage--;
  }
}

nextPage(): void {
  if (this.currentPage < this.totalPages - 1) {
    this.currentPage++;
  }
}

goToPage(pageNumber: number): void {
  if (pageNumber >= 0 && pageNumber < this.totalPages) {
    this.currentPage = pageNumber;
  }
}

getVisiblePageNumbers(): number[] {
  const totalVisiblePages = 5;
  const halfVisiblePages = Math.floor(totalVisiblePages / 2);
  
  let startPage = Math.max(1, this.currentPage + 1 - halfVisiblePages);
  let endPage = Math.min(this.totalPages, startPage + totalVisiblePages - 1);

  if (endPage - startPage + 1 < totalVisiblePages) {
    startPage = Math.max(1, endPage - totalVisiblePages + 1);
  }

  const pageNumbers: number[] = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }
  return pageNumbers;
}

getShowingStart(): number {
  return this.filteredFeedBacks.length === 0 ? 0 : (this.currentPage * this.pageSize) + 1;
}

getShowingEnd(): number {
  const endIndex = Math.min((this.currentPage + 1) * this.pageSize, this.filteredFeedBacks.length);
  return Math.max(this.getShowingStart(), endIndex);
}

// Reset pagination when filtering
resetPagination(): void {
  this.currentPage = 0;
}

}
