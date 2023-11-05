package com.filequotacontrol.app

class Tag {
    Long id
    String label
    String color
    Long companyId

    static constraints = {
        label blank: false, nullable: false
        color blank: false, nullable: false
        companyId blank: false, nullable: false
    }

    static mapping = {
        table 'TAG'
        label column: 'label'
        color column: 'color'
        companyId column: 'company_id'
        version false
    }
}
