package com.filequotacontrol.app

class UserCompanyData {
    Long userCompanyId
    String role
    String firstName
    String lastName
    String companyName
    Long userId

    UserCompanyData(UserCompany userCompany) {
        this.role = userCompany.role
        this.userCompanyId = userCompany.id
    }
}