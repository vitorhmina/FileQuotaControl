package com.filequotacontrol.app

class UserType {
    Long id
    String userType

    static constraints = {
        id generator: 'assigned'
        userType blank: false, nullable: false, unique: true
    }

    static mapping = {
        id column: 'id', generator: 'identity'
        userType column: 'user_type'
        version false
    }
}
