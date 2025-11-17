import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  api="http://localhost:3000/api/employees"
  constructor(private http:HttpClient) { }

   getEmployees():Observable<Employee[]>{
    return this.http.get<Employee[]>(`${this.api}`)
  }

   addEmployee(employee:Employee):Observable<Employee>{
    return this.http.post<Employee>(`${this.api}/add`,employee);
  }

  //  deleteEmployee(id:string){
  //   console.log(this.http.delete(`${this.api}/${id}`));

  //   return this.http.delete(`${this.api}/${id}`);
  // }

  deleteEmployee(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }

  updateEmployee(id:string,employee:Employee):Observable<Object>{
    return this.http.put(`${this.api}/${id}`,employee);
  }

  getEmpById(id:string):Observable<Object>{
    return this.http.get<Employee>(`${this.api}/${id}`);

  }
}
