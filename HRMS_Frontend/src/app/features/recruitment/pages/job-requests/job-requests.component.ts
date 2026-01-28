import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-job-requests',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule],
  templateUrl: './job-requests.component.html',
})
export class JobRequestsComponent implements OnInit {
  requests = [
    {
      department: 'الموارد البشرية',
      jobTitle: 'أخصائي توظيف',
      count: 2,
      priority: 'High',
      status: 'Pending',
    },
    {
      department: 'تقنية المعلومات',
      jobTitle: 'مطور واجهات',
      count: 1,
      priority: 'Medium',
      status: 'Approved',
    },
  ];

  ngOnInit(): void {}

  getPrioritySeverity(priority: string) {
    return priority === 'High' ? 'danger' : priority === 'Medium' ? 'warn' : 'info';
  }

  getPriorityLabel(priority: string) {
    return priority === 'High' ? 'عالية' : priority === 'Medium' ? 'متوسطة' : 'عادية';
  }

  getStatusLabel(status: string) {
    return status === 'Pending' ? 'قيد الانتظار' : status === 'Approved' ? 'تمت الموافقة' : 'مرفوض';
  }
}
