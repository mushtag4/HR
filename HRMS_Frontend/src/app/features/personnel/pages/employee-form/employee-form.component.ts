import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Tabs, TabList, Tab, TabPanels, TabPanel } from 'primeng/tabs';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { EmployeeService } from '../../../../core/services/employee.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Tabs,
    TabList,
    Tab,
    TabPanels,
    TabPanel,
    ButtonModule,
    InputTextModule,
    DatePickerModule,
    SelectModule,
  ],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss'],
})
export class EmployeeFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private employeeService = inject(EmployeeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  employeeForm: FormGroup;
  isEditMode = false;
  employeeId: number | null = null;
  activeTab = '0';

  constructor() {
    this.employeeForm = this.fb.group({
      // Personal Info
      firstNameAr: ['', Validators.required],
      secondNameAr: ['', Validators.required],
      thirdNameAr: ['', Validators.required],
      lastNameAr: ['', Validators.required],
      fullNameEn: ['', Validators.required],
      birthDate: [null, Validators.required],
      gender: ['M', Validators.required],
      maritalStatus: ['Single', Validators.required],
      nationalId: ['', Validators.required],

      // Contact Info
      mobile: ['', [Validators.required, Validators.pattern(/^05\d{8}$/)]],
      email: ['', [Validators.required, Validators.email]],

      // Job Info
      employeeNumber: ['', Validators.required],
      hireDate: [new Date(), Validators.required],
      departmentId: [null, Validators.required],
      jobId: [null, Validators.required],
      managerId: [null],

      // Financial
      basicSalary: [0, Validators.required],
      iban: ['', Validators.pattern(/^SA\d{22}$/)],
    });
  }

  ngOnInit(): void {
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.employeeId) {
      this.isEditMode = true;
      this.loadEmployee(this.employeeId);
    }
  }

  loadEmployee(id: number): void {
    this.employeeService.getById(id).subscribe((response) => {
      if (response.success) {
        this.employeeForm.patchValue(response.data);
      }
    });
  }

  onSubmit(): void {
    if (this.employeeForm.valid) {
      const data = this.employeeForm.value;
      if (this.isEditMode && this.employeeId) {
        this.employeeService.update(this.employeeId, data).subscribe((response) => {
          if (response.success) this.router.navigate(['/employees']);
        });
      } else {
        this.employeeService.create(data).subscribe((response) => {
          if (response.success) this.router.navigate(['/employees']);
        });
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
  }
}
