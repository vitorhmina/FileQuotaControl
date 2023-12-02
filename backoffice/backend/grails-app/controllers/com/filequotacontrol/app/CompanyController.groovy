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

    def getCompanyById() {
        // Extract data from the request
        Map requestData = request.getJSON() as Map
        Long companyId = requestData.id

        // Call the CompanyService to get the company by ID
        CompanyData company = companyService.getCompanyById(companyId)

        // Render the company details as JSON
        render(company as JSON)
    }

    def listCompanies() {
        // Call the CompanyService to retrieve a list of all companies
        List<CompanyData> companies = companyService.listCompanies();

        // Render the list of companies as JSON
        render(companies as JSON)
    }

    def listOwnedCompanies() {
        // Call the CompanyService to retrieve a list of companies owned by the logged-in user
        List<CompanyData> ownedCompanies = companyService.listOwnedCompanies()

        // Render the list of owned companies as JSON
        render(ownedCompanies as JSON)
    }

    def listUserEnrolledCompanies() {
        // Call the CompanyService to retrieve a list of all companies
        List<CompanyData> companies = companyService.listUserEnrolledCompanies();

        // Render the list of companies as JSON
        render(companies as JSON)
    }

    def updateCompany() {
        // Extract data from the request
        Map requestData = request.getJSON() as Map
        Long companyId = requestData.id
        String title = requestData.title
        Integer quota = requestData.quota

        // Call the CompanyService to update the company
        CompanyData result = companyService.updateCompany(companyId, title, quota)
        render(result as JSON)
    }

    def renameCompany() {
        // Extract data from the request
        Map requestData = request.getJSON() as Map
        Long companyId = requestData.id
        String title = requestData.title

        // Call the CompanyService to update the company title
        CompanyData result = companyService.renameCompany(companyId, title)
        render(result as JSON)
    }

    def deleteCompany() {
        // Extract data from the request
        Map requestData = request.getJSON() as Map
        Long companyId = requestData.id

        // Call the CompanyService to delete the company and its associated UserCompanies
        companyService.deleteCompanyWithUserCompanies(companyId)
    }
}
