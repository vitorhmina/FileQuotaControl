package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class UserController {

    UserService userService

    def registerUser() {
        Map requestData = request.getJSON() as Map

        // Extract user data from the request
        UserData userData = new UserData(
                username: requestData.username,
                firstName: requestData.firstName,
                lastName: requestData.lastName,
                email: requestData.email
        )

        String password = requestData.password

        // Call the UserService to register a new user with default user type (id = 2)
        UserData result = userService.registerUser(userData, password)
        render(result as JSON)
    }

    def registerUserByAdmin() {
        Map requestData = request.getJSON() as Map

        // Extract user data from the request
        UserData userData = new UserData(
                username: requestData.username,
                firstName: requestData.firstName,
                lastName: requestData.lastName,
                email: requestData.email,
        )

        String password = requestData.password
        Long userTypeId = requestData.userTypeId

        // Call the UserService to register a new user by admin
        UserData result = userService.registerUserByAdmin(userData, password, userTypeId)
        render(result as JSON)
    }

    def getUserById() {
        def id = params.id as Long

        // Call the UserService to get UserData by ID
        UserData userData = userService.getUserById(id)

        // Render the UserData as JSON
        render(userData as JSON)
    }

    def listUsers() {
        // Call the UserService to retrieve a list of all users
        List<UserData> users = userService.listUsers()

        // Render the list of users as JSON
        render(users as JSON)
    }

    def listCompanyUsers() {
        def companyId = params.getLong('companyId')

        // Call the UserService to retrieve a list of users for the specified company
        List<UserData> users = userService.listCompanyUsers(companyId)

        // Render the list of users as JSON
        render(users as JSON)
    }
}
