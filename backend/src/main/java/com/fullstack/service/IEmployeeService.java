package com.fullstack.service;

import com.fullstack.entity.Employee;

import java.util.List;
import java.util.Optional;


public interface IEmployeeService {

    Employee signUp(Employee employee);

    boolean signIn(String empEmailId,String empPassword);

    Optional<Employee>findById(long empId);

    List<Employee>findByName(String empName);

    List<Employee>findAll();

    Employee update(long empId, Employee employee);

    Employee changeContactNumber(long empId, long empContactNumber);

    void deleteById(long empId);

}
