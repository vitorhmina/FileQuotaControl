package com.filequotacontrol.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class CompanyService {

    UserCompanyService userCompanyService;
    CompanyService companyService;

    User loggedInUser = AuthenticationService.getLoggedInUser();

    // Service method to register a Company
    CompanyData registerCompany(CompanyData companyData) {
        // Log a message indicating the service operation
        log.info("[registerCompany] Service To Register Company")

        // Create a new Company instance
        Company newCompany = companyService.createCompany(companyData)

        // Save the Company to the database
        newCompany.save()

        // Verify if the save operation was successful or not
        if (!newCompany || !newCompany.id) {
            log.error("Failed to save the company: $newCompany")
            throw new RuntimeException("Failed to save the company")
        }

        // Create a UserCompany object to connect User and Company
        userCompanyService.createUserCompany('Owner', loggedInUser, newCompany)

        // Build Company and return it
        return buildCompanyData(newCompany)
    }

    // Service method to create a Company object
    Company createCompany(CompanyData companyData) {
        // Log a message indicating the service operation
        log.info("[createCompany] Service To Create Company")

        // Validate input data
        if (!companyData.title) {
            throw new IllegalArgumentException("Company data cannot be null or empty");
        }

        // Create a new Company instance
        Company newCompany = new Company(
                title: companyData.title,
                quota: 100,
        )

        // Return Company Instance
        return newCompany
    }


    // Service method to list Companies
    List<CompanyData> listCompanies() {
        // Log a message indicating the service operation
        log.info("[listCompanies] Service To List Companies")

        // Retrieve a list of all companies from the database
        List<Company> companies = Company.list()

        // Sort the companies list by id
        companies.sort { it.id }

        // Build CompanyData for each Company and store them in a list
        List<CompanyData> companyDataList = companies.collect { buildCompanyData(it) }

        return companyDataList
    }

    // A private method to build CompanyData from Company
    private static buildCompanyData(Company company) {
        // Verify if the input company is not null
        if (company == null) {
            throw new IllegalArgumentException("Company is null");
        }

        // Build CompanyData and return it
        return new CompanyData(company);
    }
}
