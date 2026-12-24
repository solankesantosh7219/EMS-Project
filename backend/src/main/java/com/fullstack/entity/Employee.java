package com.fullstack.entity;

import com.fullstack.validation.Adult;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Range;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "employee")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long empId;

    @Pattern(
            regexp = "^[A-Za-z]+([A-za-z]+)*$",
            message = "Employee name should not contains any special character")

    private String empName;

    @NotNull(message = "Address should not be null")
    private String empAddress;

    private  double empSalary;

    @Adult(message = "Employee Age must be >=18")
    private Integer empAge;

    @Column(unique = true)
    @Range(min = 6000000000L,max = 9999999999L,message = "Contact must be 10 Digit")
    private long empContactNumber;

    @Column(unique = true)
    @Email(message = "Email ID Must be Valid")
    private String empEmailId;

    @Pattern(
            regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@#$%^&+=!]).{8,20}$",
            message = "Password must contain 8-20 characters, uppercase, lowercase, number and special character"
    )
    private String empPassword;


}


