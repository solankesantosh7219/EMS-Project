package com.fullstack.repository;


import com.fullstack.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface EmployeeRepository extends JpaRepository<Employee,Long> {

    //Custom methods

    Employee findByEmpEmailIdAndEmpPassword(String empEmailId,String empPassword);


    //JPAQL- Partail Match and Ignore case
    //@Query
    List<Employee> findByEmpName(String empName);

}
