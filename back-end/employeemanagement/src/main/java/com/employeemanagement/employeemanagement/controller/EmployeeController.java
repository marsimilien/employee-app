package com.employeemanagement.employeemanagement.controller;

import com.employeemanagement.employeemanagement.model.employee;
import com.employeemanagement.employeemanagement.service.EmployeeService;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/home")

public class EmployeeController {
    private employee employee;

    private EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    @GetMapping("/get")
    public List<employee> getAllEmployees() {
        return employeeService.getAllEmployeeService();
    }

    @PostMapping("/post")
    public employee postNewEmployee(@RequestBody employee newEmp) {
        return employeeService.postEmployeeService(newEmp);
    }

    @DeleteMapping("/del-emp/{id}")
    public void deleteEmployee(@PathVariable("id") List<Long> id) {
        employeeService.deleteEmployeeService(id);
    }

    @GetMapping({ "/find-emp/{name}"})
    public employee findEmpByName(@PathVariable("name") String name) {
        return employeeService.findEmpByName(name);
    }
}
