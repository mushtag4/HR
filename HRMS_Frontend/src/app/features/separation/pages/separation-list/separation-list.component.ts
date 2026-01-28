import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-separation',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule],
  templateUrl: './separation-list.component.html',
})
export class SeparationComponent implements OnInit {
  items = [
    {
      employeeName: 'أحمد محمد',
      separationType: 'Resignation',
      date: '2024-06-30',
      reason: 'Better opportunity',
      status: 'Pending Approval',
    },
    {
      employeeName: 'خالد علي',
      separationType: 'Contract End',
      date: '2024-05-15',
      reason: 'Project completed',
      status: 'Completed',
    },
  ];

  ngOnInit(): void {}

  getTypeLabel(type: string) {
    switch (type) {
      case 'Resignation':
        return 'استقالة';
      case 'Contract End':
        return 'انتهاء عقد';
      case 'Termination':
        return 'فصل';
      default:
        return type;
    }
  }

  getStatusSeverity(status: string) {
    return status === 'Completed' ? 'success' : 'warn';
  }

  getStatusLabel(status: string) {
    return status === 'Completed' ? 'تم التنفيذ' : 'تحت الإجراء';
  }
}
