import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-disciplinary',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule],
  templateUrl: './disciplinary-list.component.html',
})
export class DisciplinaryComponent implements OnInit {
  actions = [
    {
      employeeName: 'أحمد محمد',
      type: 'Warning',
      date: '2024-05-10',
      reason: 'Late arrival',
      status: 'Active',
    },
    {
      employeeName: 'سارة علي',
      type: 'Deduction',
      date: '2024-04-12',
      reason: 'Policy violation',
      status: 'Closed',
    },
  ];

  ngOnInit(): void {}

  getStatusSeverity(status: string) {
    return status === 'Active' ? 'danger' : 'info';
  }

  getStatusLabel(status: string) {
    return status === 'Active' ? 'نشط' : 'مغلق';
  }

  getTypeLabel(type: string) {
    switch (type) {
      case 'Warning':
        return 'إنذار شفهي';
      case 'Deduction':
        return 'خصم من الراتب';
      default:
        return type;
    }
  }
}
