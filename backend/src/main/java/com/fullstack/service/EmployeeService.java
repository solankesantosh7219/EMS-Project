package com.fullstack.service;
//Business Logic
import com.fullstack.entity.Employee;
import com.fullstack.exception.RecordNotFoundException;
import com.fullstack.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;


@Service
@RequiredArgsConstructor

public class EmployeeService  implements   IEmployeeService{

    private final EmployeeRepository employeeRepository;



    @Override
    public Employee signUp(Employee employee) {
        return employeeRepository.save(employee);
    }

    @Override
    public boolean signIn(String empEmailId, String empPassword) {

        return employeeRepository.findByEmpEmailIdAndEmpPassword(empEmailId,empPassword)!= null;
    }

    @Override
    public Optional<Employee> findById(long empId) {
        return Optional.of(employeeRepository.findById(empId)
                .orElseThrow(() ->
                        new RecordNotFoundException("Employee does not exist")));
    }

    @Override
    public List<Employee> findByName(String empName) {
        return employeeRepository.findByEmpName(empName);
    }

    @Override
    public List<Employee> findAll() {
        return employeeRepository.findAll();
    }

    @Override
    public Employee update(long empId, Employee employee) {
        Employee employee1 = findById(empId).get();
        employee1.setEmpName(employee.getEmpName());
        employee1.setEmpAddress(employee.getEmpAddress());
        employee1.setEmpContactNumber(employee.getEmpContactNumber());
        employee1.setEmpSalary(employee.getEmpSalary());
        employee1.setEmpEmailId(employee.getEmpEmailId());
        employee1.setEmpPassword(employee.getEmpPassword());



        return employeeRepository.save(employee1);
    }

    @Override
    public Employee changeContactNumber(long empId, long empContactNumber) {

        Employee employee = findById(empId).get();
        employee.setEmpContactNumber(empContactNumber);

        return employeeRepository.save(employee);
    }

    @Override
    public void deleteById(long empId) {
          employeeRepository.deleteById(empId);
    }
}
