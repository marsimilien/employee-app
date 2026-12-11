import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { employee } from './model/employee';

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {
    apiUrl = '';
    constructor(private http: HttpClient) { }
    employeeGet(): Observable<employee[]> {
        return this.http.get<employee[]>(`${this.apiUrl}/home/get`);
    }

    employeePost(newEmp: employee): Observable<employee> {
        return this.http.post<employee>(`${this.apiUrl}/home/post`, newEmp);
    }
    employeeDel(delEmp: number): Observable<employee> {
        return this.http.delete<employee>(`${this.apiUrl}/home/del-emp/${delEmp}`);
    }
    employeefind(findEmp: number): Observable<employee> {
        return this.http.get<employee>(`${this.apiUrl}/home/find-emp/${findEmp}`);
    }
}

