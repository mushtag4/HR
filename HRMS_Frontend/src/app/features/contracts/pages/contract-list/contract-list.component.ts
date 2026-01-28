import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-contract-list',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule],
  templateUrl: './contract-list.component.html',
  styleUrls: ['./contract-list.component.scss'],
})
export class ContractListComponent implements OnInit {
  contracts = [
    {
      employeeName: 'أحمد محمد',
      contractType: 'Full-time',
      startDate: '2023-01-01',
      endDate: '2025-01-01',
      status: 'Active',
    },
    {
      employeeName: 'سارة علي',
      contractType: 'Part-time',
      startDate: '2023-06-01',
      endDate: '2024-06-01',
      status: 'Expiring Soon',
    },
  ];

  ngOnInit(): void {}

  getStatusSeverity(status: string) {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Expiring Soon':
        return 'warn';
      case 'Terminated':
        return 'danger';
      default:
        return 'info';
    }
  }

  getStatusLabel(status: string) {
    switch (status) {
      case 'Active':
        return 'نشط';
      case 'Expiring Soon':
        return 'ينتهي قريباً';
      case 'Terminated':
        return 'منتهي';
      default:
        return status;
    }
  }
}
