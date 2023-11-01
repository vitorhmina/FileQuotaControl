package com.filequotacontrol.app

class Folder {
    Long id
    String name
    Date creationDate
    String status
    Long userId
    Long companyId

    static constraints = {
        id generator: 'assigned'
        name blank: false, nullable: false
        creationDate blank: false, nullable: false
        status blank: false, nullable: false
        userId blank: false, nullable: false
        companyId blank: false, nullable: false
    }

    static mapping = {
        id column: 'id', generator: 'identity'
        name column: 'name'
        creationDate column: 'creation_date'
        status column: 'status'
        userId column: 'user_id'
        companyId column: 'company_id'
        version false
    }
}
