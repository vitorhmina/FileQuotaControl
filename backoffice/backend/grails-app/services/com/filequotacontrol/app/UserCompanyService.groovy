package com.filequotacontrol.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class UserCompanyService {

    UserService userService;
    CompanyService companyService;

    User loggedInUser = AuthenticationService.getLoggedInUser();

    // Service method to create a UserCompany
    UserCompanyData createUserCompany(String role, Long userId, Long companyId) {
        // Log a message indicating the service operation
        log.info("[createUserCompany] Service To Create User Company");
        log.info("Received User ID: ${userId}")
        log.info("Received Company ID: ${companyId}")

        log.info("[createUserCompany] Creating UserCompany - Role: $role, User: $userId, Company: $companyId")


        // Check if any of the input parameters is null and throw an exception if they are
        if (role == null || userId == null || companyId == null) {
            throw new IllegalArgumentException("Role, User, and Company cannot be null");
        }

        User user = userService.getUserById(userId)
        Company company = companyService.getCompanyById(companyId)

        // Create a new UserCompany instance and set its properties
        UserCompany userCompany = new UserCompany(
                role: role,
                user: user,
                company: company
        )

        log.info("Before saving: ${userCompany}")
        userCompany.save()
        log.info("After saving: ${userCompany}")

        // Return the created UserCompany instance
        return buildUserCompanyData(userCompany)
    }

    List<UserCompanyData> listUsersInCompany(Long companyId) {
        if (companyId == null) {
            throw new IllegalArgumentException("Company ID cannot be null")
        }

        // Get the company
        Company company = companyService.getCompanyById(companyId)

        // Query the UserCompany table to get the list of users for the company
        List<UserCompany> userCompanies = UserCompany.findAllByCompany(company)

        // Build UserData for each User and store them in a list, including user type
        List<UserCompanyData> users = userCompanies.collect { userCompany ->
            def userCompanyData = buildUserCompanyData(userCompany)
            // Fetch the user type using userTypeId
            User user = userCompany.user
            userCompanyData.username = user ? user.username : null
            userCompanyData
        }

        return users
    }

    List<CompanyData> listUserRoles() {

        // Query the UserCompany table to get the list of companies for the user
        List<UserCompany> userCompanies = UserCompany.findAllByUser(loggedInUser)

        // Build CompanyData for each UserCompany and store them in a list
        List<UserCompanyData> companies = userCompanies.collect { userCompany ->
            def userCompanyData = buildUserCompanyData(userCompany)
            // Fetch the user type using userTypeId
            Company company = userCompany.company
            userCompanyData.companyName = company ? company.title : null
            userCompanyData
        }

        return companies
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
