package com.filequotacontrol.app

class UserCompanyData {
    String role
    String username
    String companyName
    Long userId

    UserCompanyData(UserCompany userCompany) {
        this.role = userCompany.role
    }
}