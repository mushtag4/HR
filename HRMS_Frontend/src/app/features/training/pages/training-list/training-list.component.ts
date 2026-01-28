import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-training',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule],
  templateUrl: './training-list.component.html',
})
export class TrainingComponent implements OnInit {
  courses = [
    {
      title: 'أساسيات القيادة',
      provider: 'Internal',
      date: '2024-07-01',
      employeesCount: 10,
      status: 'Planned',
    },
    {
      title: 'إدارة الوقت',
      provider: 'External',
      date: '2024-05-20',
      employeesCount: 5,
      status: 'In Progress',
    },
  ];

  ngOnInit(): void {}

  getStatusSeverity(status: string) {
    switch (status) {
      case 'Completed':
        return 'success';
      case 'In Progress':
        return 'info';
      case 'Planned':
        return 'warn';
      default:
        return 'secondary';
    }
  }

  getStatusLabel(status: string) {
    switch (status) {
      case 'Completed':
        return 'مكتمل';
      case 'In Progress':
        return 'قيد التنفيذ';
      case 'Planned':
        return 'مخطط له';
      default:
        return status;
    }
  }
}
