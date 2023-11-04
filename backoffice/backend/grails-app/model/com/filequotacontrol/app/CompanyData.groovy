package com.filequotacontrol.app

class CompanyData {
    String title
    Integer quota

    CompanyData(Company company) {
        this.title = company.title
        this.quota = company.quota
    }
}
