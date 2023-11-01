package com.filequotacontrol.app

class Tag {
    Long id
    String label
    String color
    Long companyId

    static constraints = {
        id generator: 'assigned'
        label blank: false, nullable: false
        color blank: false, nullable: false
        companyId blank: false, nullable: false
    }

    static mapping = {
        id column: 'id', generator: 'identity'
        label column: 'label'
        color column: 'color'
        companyId column: 'company_id'
        version false
    }
}
