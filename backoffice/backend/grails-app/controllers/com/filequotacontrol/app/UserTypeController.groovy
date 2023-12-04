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
        def userTypeId = params.userTypeId as Long

        // Call the UserTypeService to get UserTypeData by ID
        UserTypeData userTypeData = userTypeService.getUserTypeById(userTypeId)

        // Render the UserTypeData as JSON
        render(userTypeData as JSON)
    }

    def listUserTypes() {
        // Call the UserTypeService to retrieve a list of all user types
        List<UserTypeData> userTypes = userTypeService.listUserTypes()

        // Render the list of user types as JSON
        render(userTypes as JSON)
    }

    /**
     * Controller method to update a UserType.
     * Expects JSON: { 'userType' }.
     * Path parameter: 'userTypeId'.
     * Returns the updated UserTypeData as JSON.
     */
    def updateUserType() {
        def requestData = request.getJSON() as Map
        def userTypeId = params.userTypeId as Long

        String newUserType = requestData.newUserType

        log.info("[updateUserType] Controller method called with userTypeId: $userTypeId")

        // Call the UserTypeService to update a tag
        UserTypeData result = userTypeService.updateUserType(userTypeId, newUserType)

        // Render the updated result as JSON
        render(result as JSON)
    }

    /**
     * Controller method to delete a UserType by ID.
     * Path parameter: 'userTypeId'.
     * Returns the updated UserTypeData as JSON.
     */
    def deleteUserType() {
        def userTypeId = params.userTypeId as Long

        log.info("[deleteUserType] Controller method called with userTypeId: $userTypeId")

        // Call the UserTypeService to delete the tag
        UserTypeData userTypeData = userTypeService.deleteUserType(userTypeId)

        // Render the updated UserTypeData as JSON
        render(userTypeData as JSON)
    }
}
