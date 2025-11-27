import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SupportAgentService } from 'src/app/services/support-agent.service';

@Component({
  selector: 'app-support-agent-management',
  templateUrl: './support-agent-management.component.html',
  styleUrls: ['./support-agent-management.component.css']
})
export class SupportAgentManagementComponent implements OnInit {

  id: number | null = null;
  supportAgentForm: FormGroup;
  isAdd: boolean = true; // true = Add mode, false = Edit mode

  constructor(
    private service: SupportAgentService,
    private active: ActivatedRoute,
    private route: Router,
    private fb: FormBuilder
  ) {
    this.supportAgentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(4)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      expertise: ['', Validators.required],
      experience: ['', [Validators.required, Validators.min(1)]],
      status: ['', Validators.required],
      addedDate: ['', Validators.required],
      shiftTiming: ['', Validators.required],
      remarks: ['', Validators.maxLength(500)]
    });
  }

  ngOnInit(): void {
    const idParam = this.active.snapshot.params['id'];
    this.id = idParam ? +idParam : null;
    this.isAdd = !this.id; // true = Add, false = Edit
  
    if (this.isAdd) {
      // ADD MODE: Set defaults (status = Active, addedDate = today)
      const today = new Date().toISOString().split('T')[0];
  
      this.supportAgentForm.patchValue({
        status: 'Active',                    // Auto-set, field hidden in HTML
        addedDate: today                     // Will be sent to backend
      });
  
    } else {
      // EDIT MODE: Load agent from API
      this.service.getAgentById(this.id!).subscribe({
        next: (agent) => {
          const formattedDate = agent.addedDate
            ? new Date(agent.addedDate).toISOString().split('T')[0]
            : new Date().toISOString().split('T')[0];
  
          this.supportAgentForm.patchValue({
            name: agent.name || '',
            email: agent.email || '',
            phone: agent.phone || '',
            expertise: agent.expertise || '',
            experience: agent.experience || '',
            status: agent.status || 'Active',     // Use existing status (fallback to Active)
            addedDate: formattedDate,
            shiftTiming: agent.shiftTiming || '',
            remarks: agent.remarks || ''
          });
        },
        error: (err) => {
          console.error('Failed to load agent:', err);
          alert('Failed to load agent details');
        }
      });
    }
  }

  addSupportAgents() {
    if (this.supportAgentForm.invalid) {
      this.supportAgentForm.markAllAsTouched();
      return;
    }
    this.service.addAgent(this.supportAgentForm.value).subscribe(() => {
      this.route.navigateByUrl('manager/viewSupportAgent');
    });
  }

  updateSupportAgents() {
    if (!this.id || this.supportAgentForm.invalid) {
      this.supportAgentForm.markAllAsTouched();
      return;
    }
    this.service.updateAgent(this.id, this.supportAgentForm.value).subscribe(() => {
      this.route.navigateByUrl('manager/viewSupportAgent');
    });
  }
}