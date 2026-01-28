import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-performance',
  standalone: true,
  imports: [CommonModule, TableModule, ProgressBarModule, TagModule],
  templateUrl: './performance-list.component.html',
})
export class PerformanceComponent implements OnInit {
  evaluations = [
    { employeeName: 'أحمد محمد', period: 'Q1 2024', score: 85, status: 'Completed' },
    { employeeName: 'سارة علي', period: 'Q1 2024', score: 92, status: 'Completed' },
    { employeeName: 'محمد خالد', period: 'Q1 2024', score: null, status: 'In Progress' },
  ];

  ngOnInit(): void {}

  getStatusSeverity(status: string) {
    return status === 'Completed' ? 'success' : 'warn';
  }

  getStatusLabel(status: string) {
    return status === 'Completed' ? 'مكتمل' : 'قيد التقييم';
  }
}
