package com.filequotacontrol.app

class Tag {
    Long id
    String label
    String color
    Company company

    static constraints = {
        id generator: 'assigned'
        label blank: false, nullable: false
        color blank: false, nullable: false
    }

    static mapping = {
        id column: 'id', generator: 'identity'
        label column: 'label'
        color column: 'color'
        companyId column: 'company_id'
        company column: 'companyId', joinTable: [name: 'COMPANY', key: 'id']
        version false
    }
}
