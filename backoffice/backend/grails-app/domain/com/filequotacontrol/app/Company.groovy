package com.filequotacontrol.app

class Company {
    Long id
    String title
    Integer quota

    static constraints = {
        id generator: 'assigned'
        title blank: false, nullable: false, unique: true
        quota blank: false, nullable: false
    }

    static mapping = {
        id column: 'id', generator: 'identity'
        title column: 'title'
        quota column: 'quota'
        version false
    }
}