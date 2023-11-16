package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class UserTypeController {

    UserTypeService userTypeService

    def createUserType() {
        Map requestData = request.getJSON() as Map

        String userType = requestData.userType

        UserTypeData result = userTypeService.createUserType(userType)
        render(result as JSON)
    }

    def getUserTypeById() {
        def id = params.id as Long

        // Call the UserTypeService to get UserTypeData by ID
        UserTypeData userTypeData = userTypeService.getUserTypeById(id)

        // Render the UserTypeData as JSON
        render(userTypeData as JSON)
    }

    def listUserTypes() {
        // Call the UserTypeService to retrieve a list of all user types
        List<UserTypeData> userTypes = userTypeService.listUserTypes()

        // Render the list of user types as JSON
        render(userTypes as JSON)
    }

    def updateUserType() {
        def id = params.id as Long
        Map requestData = request.getJSON() as Map
        String userType = requestData.userType

        UserTypeData result = userTypeService.updateUserType(id, userType)
        render(result as JSON)
    }

    def deleteUserType() {
        def id = params.id as Long
        userTypeService.deleteUserType(id)
    }


}
