package com.fullstack.controller;

import com.fullstack.entity.Employee;
import com.fullstack.service.IEmployeeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import org.springframework.web.bind.annotation.CrossOrigin;


@CrossOrigin(origins =  {
        "http://localhost:5173",
        "http://localhost"
})
@RestController
@RequestMapping("/employees")
@RequiredArgsConstructor
@Slf4j  // for log
public class EmployeeController {
    private final IEmployeeService employeeService;

    @PostMapping("/signup")
    public ResponseEntity<Employee> signUp( @Valid  @RequestBody Employee employee){

        log.info("@@@@@@Trying to signup for Employee:"+employee.getEmpName());
        return new ResponseEntity<>(employeeService.signUp(employee), HttpStatus.CREATED);
    }

    @GetMapping("/signin/{empEmailId}/{empPassword}")
    public ResponseEntity<Boolean>signIn(@PathVariable String empEmailId,@PathVariable String empPassword){
            return new ResponseEntity<>(employeeService.signIn(empEmailId,empPassword),HttpStatus.OK);
    }

    @GetMapping("/findbyid/{empId}")
    public ResponseEntity<Optional<Employee>> findById(@PathVariable long empId){
        return new ResponseEntity<>(employeeService.findById(empId),HttpStatus.OK);
    }

    @GetMapping("/findbyname/{empName}")
    public ResponseEntity<List<Employee>> findByName(@PathVariable String empName){
        return new ResponseEntity<>(employeeService.findByName(empName),HttpStatus.OK);
    }

    @GetMapping("/findall")
    public ResponseEntity<List<Employee>> findAll(){

         return new ResponseEntity<>(employeeService.findAll(),HttpStatus.OK);
    }

    @PutMapping("/update/{empId}")
    public ResponseEntity<Employee>update(@PathVariable long empId, @Valid @RequestBody Employee employee){
        return new ResponseEntity<>(employeeService.update(empId,employee),HttpStatus.CREATED);
    }

    @PatchMapping("/changecontactnumber/{empId}/{empContactNumber}")
    public ResponseEntity<Employee>changeContactNumber(@PathVariable long empId,@PathVariable long empContactNumber){

        return new ResponseEntity<>(employeeService.changeContactNumber( empId,empContactNumber),HttpStatus.CREATED);
    }

    @DeleteMapping("/deletebyid/{empId}")
    public ResponseEntity<Void> deleteById(@PathVariable long empId) {


            employeeService.deleteById(empId);

            return new ResponseEntity<>(HttpStatus.NO_CONTENT);

    }
}

