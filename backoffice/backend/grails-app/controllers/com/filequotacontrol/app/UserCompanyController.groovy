package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class UserCompanyController {

    UserCompanyService userCompanyService;

    // Controller method to create a role for a selected user in a selected company
    def assignUserRole() {
        def requestData = request.getJSON() as Map

        String role = requestData.role
        Long userId = requestData.userId
        Long companyId = requestData.companyId

        log.info("[assignUserRole] Received Request Data: $requestData")
        log.info("[assignUserRole] userId: $userId")
        log.info("[assignUserRole] companyId: $companyId")



        UserCompanyData result = userCompanyService.createUserCompany(role, userId, companyId)
        render(result as JSON)
    }

    def listCompanyEmployees() {
        def companyId = params.getLong('companyId')

        // Call the CompanyService to retrieve a list of companies owned by the logged-in user
        List<UserCompanyData> users = userCompanyService.listUsersInCompany(companyId)

        // Render the list of owned companies as JSON
        render(users as JSON)
    }

    def listUserRoles() {
        // Call the CompanyService to retrieve a list of companies owned by the logged-in user
        List<UserCompanyData> companies = userCompanyService.listUserRoles()

        // Render the list of owned companies as JSON
        render(companies as JSON)
    }
}
