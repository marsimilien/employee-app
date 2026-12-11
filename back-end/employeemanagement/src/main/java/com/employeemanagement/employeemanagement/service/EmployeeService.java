package com.employeemanagement.employeemanagement.service;

import com.employeemanagement.employeemanagement.model.employee;
import com.employeemanagement.employeemanagement.repository.EmployeeRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {

     private EmployeeRepo employeeRepo;

     EmployeeService(EmployeeRepo employeeRepo) {
         this.employeeRepo = employeeRepo;
     }

     public List<employee>  getAllEmployeeService() {
         return this.employeeRepo.findAll();
     }

    public employee postEmployeeService(employee newEmployee) {
        return employeeRepo.save(newEmployee);
    }

    public void deleteEmployeeService(List<Long> id) {
          employeeRepo.deleteAllById(id);
    }

    public employee findEmpByName(String findEmp) {
         return employeeRepo.findByName(findEmp);

    }
}
