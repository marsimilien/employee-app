package com.employeemanagement.employeemanagement.repository;

import com.employeemanagement.employeemanagement.model.employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmployeeRepo extends JpaRepository<employee, Long> {
    employee findByName(String name);
}
