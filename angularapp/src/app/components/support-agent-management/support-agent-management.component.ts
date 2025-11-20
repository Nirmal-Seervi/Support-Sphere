import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SupportAgent } from 'src/app/models/support-agent.model';
import { SupportAgentService } from 'src/app/services/support-agent.service';

@Component({
  selector: 'app-support-agent-management',
  templateUrl: './support-agent-management.component.html',
  styleUrls: ['./support-agent-management.component.css']
})
export class SupportAgentManagementComponent implements OnInit {

  id: number;
  supportAgentForm: FormGroup;
  profileImagePreview: string | ArrayBuffer | null = null;

  constructor(
    private service: SupportAgentService,
    private active: ActivatedRoute,
    private route: Router,
    private fb: FormBuilder
  ) {
    this.supportAgentForm = fb.group({
      name: ['', [Validators.required, Validators.minLength(4)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      expertise: ['', Validators.required],
      experience: ['', Validators.required],
      status: ['', Validators.required],
      addedDate: ['', Validators.required],
      profile: ['', Validators.required],       
      shiftTiming: ['', Validators.required],
      remarks: ['', [Validators.required, Validators.maxLength(500)]]
    });
  }

  ngOnInit(): void {
    const idParam = this.active.snapshot.params['id'];
    if (idParam != null) {
      this.id = +idParam;
      this.service.getAgentById(this.id).subscribe((data: SupportAgent) => {
        this.supportAgentForm.patchValue({
          name: data.name,
          email: data.email,
          phone: data.phone,
          expertise: data.expertise,
          experience: data.experience,
          status: data.status,
          addedDate: data.addedDate,
          shiftTiming: data.shiftTiming,
          remarks: data.remarks,
          profile: data.profile 
        });

        
        if (data.profile) {
          this.profileImagePreview = data.profile.startsWith('data:image')
            ? data.profile
            : 'data:image/jpeg;base64,' + data.profile;
        }
      });
    }
  }

 
  triggerFileInput(): void {
    const fileInput = document.getElementById('profileUpload') as HTMLElement;
    fileInput.click();
  }

 
  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      
      if (!file.type.match('image.*')) {
        alert('Please upload a valid image file');
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        alert('Image size should be less than 2MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profileImagePreview = e.target.result;
        this.supportAgentForm.patchValue({
          profile: e.target.result 
        });
        this.supportAgentForm.get('profile')?.markAsTouched();
      };
      reader.readAsDataURL(file);
    }
  }

  addSupportAgents() {
    if (this.supportAgentForm.invalid) {
      this.supportAgentForm.markAllAsTouched();
      return;
    }
    this.service.addAgent(this.supportAgentForm.value).subscribe(() => {
      this.route.navigateByUrl('');
    });
  }

  updateSupportAgents() {
    if (!this.id || this.supportAgentForm.invalid) {
      this.supportAgentForm.markAllAsTouched();
      return;
    }
    this.service.updateAgent(this.id, this.supportAgentForm.value).subscribe(() => {
      this.route.navigateByUrl('');
    });
  }

  deleteSupportAgents() {
    if (!this.id) return;
    if (confirm('Are you sure you want to delete this agent?')) {
      this.service.deleteAgent(this.id).subscribe(() => {
        this.route.navigateByUrl('');
      });
    }
  }
}