import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule],
  templateUrl: './document-list.component.html',
})
export class DocumentsComponent implements OnInit {
  documents = [
    {
      title: 'بطاقة الهوية',
      employeeName: 'أحمد محمد',
      expiryDate: '2025-12-31',
      type: 'Personal',
      status: 'Valid',
    },
    {
      title: 'رخصة القيادة',
      employeeName: 'سارة علي',
      expiryDate: '2024-05-10',
      type: 'Personal',
      status: 'Expired',
    },
  ];

  ngOnInit(): void {}

  getStatusSeverity(status: string) {
    return status === 'Valid' ? 'success' : 'danger';
  }

  getStatusLabel(status: string) {
    return status === 'Valid' ? 'ساري' : 'منتهي';
  }
}
