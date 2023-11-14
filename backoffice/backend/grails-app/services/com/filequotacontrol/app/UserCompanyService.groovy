package com.filequotacontrol.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class UserCompanyService {

    // Service method to create a UserCompany
    UserCompany createUserCompany(String role, User user, Company company) {
        // Log a message indicating the service operation
        log.info("[createUserCompany] Service To Create User Company");
        log.info("[createUserCompany] Creating UserCompany - Role: $role, User: $user, Company: $company")


        // Check if any of the input parameters is null and throw an exception if they are
        if (role == null || user == null || company == null) {
            throw new IllegalArgumentException("Role, User, and Company cannot be null");
        }

        // Create a new UserCompany instance and set its properties
        UserCompany userCompany = new UserCompany(
                role: role,
                user: user,
                company: company
        )

        // Save the UserCompany to the database
        userCompany.save()

        /*
        // Return the created UserCompany instance
        return buildUserCompanyData(userCompany);*/
    }

    // A private method to build UserCompanyData from UserCompany
    private static buildUserCompanyData(UserCompany userCompany) {
        // Verify if the input userCompany is not null
        if (userCompany == null) {
            throw new IllegalArgumentException("UserCompany is null");
        }

        // Build UserCompanyData and return it
        return new UserCompanyData(userCompany);
    }
}
