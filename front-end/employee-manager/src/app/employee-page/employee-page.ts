import { Component, OnInit, computed, signal } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { employee } from '../model/employee';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-employee-page',
  styleUrl: './employee-page.scss',
  templateUrl: './employee-page.html',
})
export class EmployeePage implements OnInit {
  readonly employeeList = signal<employee[]>([]);
  readonly loadError = signal('');
  readonly searchTerm = signal('');
  readonly sortOption = signal('1');
  readonly filteredEmployeeList = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const employees = term
      ? this.employeeList().filter(employee =>
          [
            employee.name,
            employee.email,
            employee.jobTittle,
            employee.phone
          ].some(value => value?.toLowerCase().includes(term))
        )
      : [...this.employeeList()];

    if (this.sortOption() === '2') {
      return employees.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (this.sortOption() === '3') {
      return employees.sort((a, b) => b.name.localeCompare(a.name));
    }

    return employees;
  });

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.getAllEmps();
  }

  getAllEmps() {
    this.loadError.set('');
    this.employeeService.employeeGet().subscribe({
      next: (employees: employee[]) => {
        this.employeeList.set(employees);
      },
      error: (error) => {
        this.employeeList.set([]);
        this.loadError.set('Unable to load employees.');
        console.error('Unable to load employees:', error);
      }
    });
  }
  deleteEmp(empId: number) {
    this.loadError.set('');
    this.employeeService.employeeDel(empId).subscribe({
      next: () => {
        this.getAllEmps();
      },
      error: (error) => {
        this.loadError.set('Unable to delete employee.');
        console.error('Unable to delete employee:', error);
      }
    });
  }
}
