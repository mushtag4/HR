import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-leave-requests',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule],
  templateUrl: './leave-requests.component.html',
})
export class LeaveRequestsComponent implements OnInit {
  requests = [
    {
      employeeName: 'أحمد محمد',
      leaveType: 'Annual',
      startDate: '2024-06-01',
      endDate: '2024-06-05',
      status: 'Pending',
    },
    {
      employeeName: 'سارة علي',
      leaveType: 'Sick',
      startDate: '2024-05-15',
      endDate: '2024-05-16',
      status: 'Approved',
    },
  ];

  ngOnInit(): void {}

  getStatusSeverity(status: string) {
    switch (status) {
      case 'Approved':
        return 'success';
      case 'Pending':
        return 'warn';
      case 'Rejected':
        return 'danger';
      default:
        return 'info';
    }
  }

  getStatusLabel(status: string) {
    switch (status) {
      case 'Approved':
        return 'مقبولة';
      case 'Pending':
        return 'قيد المراجعة';
      case 'Rejected':
        return 'مرفوضة';
      default:
        return status;
    }
  }

  getLeaveTypeLabel(type: string) {
    switch (type) {
      case 'Annual':
        return 'سنوية';
      case 'Sick':
        return 'مرضية';
      case 'Unpaid':
        return 'بدون راتب';
      default:
        return type;
    }
  }
}
