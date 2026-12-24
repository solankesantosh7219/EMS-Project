package com.fullstack.validation;

import jakarta.validation.*;

public class AdultValidator implements ConstraintValidator<Adult, Integer> {

    @Override
    public boolean isValid(
            Integer age,
            ConstraintValidatorContext context) {

        if (age == null) {
            return true;
        }

        return age >= 18;
    }
}
