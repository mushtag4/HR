import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Employee } from '../models/employee.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private controller = 'Employees';

  constructor(private api: ApiService) {}

  getAll(): Observable<ApiResponse<Employee[]>> {
    return this.api.get<Employee[]>(this.controller);
  }

  getById(id: number): Observable<ApiResponse<Employee>> {
    return this.api.get<Employee>(`${this.controller}/${id}`);
  }

  create(employee: Employee): Observable<ApiResponse<Employee>> {
    return this.api.post<Employee>(this.controller, employee);
  }

  update(id: number, employee: Employee): Observable<ApiResponse<Employee>> {
    return this.api.put<Employee>(`${this.controller}/${id}`, employee);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.api.delete<void>(`${this.controller}/${id}`);
  }
}
