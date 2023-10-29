package com.filequotacontrol.app

class UserCompany {
    String role
    Long userId
    Long companyId

    static constraints = {
        role blank: false, nullable: false
        userId blank: false, nullable: false
        companyId blank: false, nullable: false
    }

    static mapping = {
        table 'USER_COMPANY'
        version false
        role column: 'role'
        userId column: 'user_id'
        companyId column: 'company_id'
    }
}
