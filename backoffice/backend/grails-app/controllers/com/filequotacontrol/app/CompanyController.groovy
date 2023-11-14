package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class CompanyController {

    CompanyService companyService

    def registerCompany() {
        Map requestData = request.getJSON() as Map

        // Extract user data from the request
        CompanyData companyData = new CompanyData(
                title: requestData.title
        )

        String title = requestData.title

        CompanyData result = companyService.registerCompany(companyData)
        render(result as JSON)
    }

    def listCompanies() {
        // Call the CompanyService to retrieve a list of all companies
        List<CompanyData> companies = companyService.listCompanies();

        // Render the list of companies as JSON
        render(companies as JSON)
    }
}
