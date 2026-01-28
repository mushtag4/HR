import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-promotions',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule],
  templateUrl: './promotions-list.component.html',
})
export class PromotionsComponent implements OnInit {
  items = [
    {
      employeeName: 'أحمد محمد',
      type: 'Promotion',
      currentPosition: 'Junior Developer',
      newPosition: 'Senior Developer',
      date: '2024-06-01',
      status: 'Approved',
    },
    {
      employeeName: 'سارة علي',
      type: 'Transfer',
      currentPosition: 'HR',
      newPosition: 'Finance',
      date: '2024-05-15',
      status: 'Pending',
    },
  ];

  ngOnInit(): void {}

  getTypeLabel(type: string) {
    return type === 'Promotion' ? 'ترقية' : 'نقل إداري';
  }

  getStatusSeverity(status: string) {
    return status === 'Approved' ? 'success' : 'warn';
  }

  getStatusLabel(status: string) {
    return status === 'Approved' ? 'تم الاعتماد' : 'تحت المراجعة';
  }
}
