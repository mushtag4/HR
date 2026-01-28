import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-attendance-list',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule],
  templateUrl: './attendance-list.component.html',
  styleUrls: ['./attendance-list.component.scss'],
})
export class AttendanceListComponent implements OnInit {
  attendanceData = [
    {
      employeeName: 'أحمد محمد',
      date: '2024-05-20',
      clockIn: '08:00',
      clockOut: '16:00',
      status: 'Present',
    },
    {
      employeeName: 'سارة علي',
      date: '2024-05-20',
      clockIn: '08:15',
      clockOut: '16:00',
      status: 'Late',
    },
  ];

  ngOnInit(): void {}

  getStatusSeverity(status: string) {
    switch (status) {
      case 'Present':
        return 'success';
      case 'Late':
        return 'warn';
      case 'Absent':
        return 'danger';
      default:
        return 'info';
    }
  }

  getStatusLabel(status: string) {
    switch (status) {
      case 'Present':
        return 'حاضر';
      case 'Late':
        return 'متأخر';
      case 'Absent':
        return 'غائب';
      default:
        return status;
    }
  }
}
