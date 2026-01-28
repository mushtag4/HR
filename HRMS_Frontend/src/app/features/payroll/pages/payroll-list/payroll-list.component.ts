import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-payroll-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule],
  templateUrl: './payroll-list.component.html',
})
export class PayrollListComponent implements OnInit {
  salaries = [
    {
      employeeName: 'أحمد محمد',
      basicSalary: 5000,
      allowances: 1000,
      deductions: 200,
      netSalary: 5800,
      month: '2024-05',
    },
    {
      employeeName: 'سارة علي',
      basicSalary: 7000,
      allowances: 1500,
      deductions: 300,
      netSalary: 8200,
      month: '2024-05',
    },
  ];

  ngOnInit(): void {}

  generatePayslip(record: any) {
    console.log('Generating payslip for', record.employeeName);
  }
}
