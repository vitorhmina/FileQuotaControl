package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class UserController {

    UserService userService

    def createUser() {
        Map requestData = request.getJSON() as Map

        String username = requestData.username
        String firstName = requestData.firstName
        String lastName = requestData.lastName
        String email = requestData.email
        String password = requestData.password

        UserData result = userService.createUser(username, firstName, lastName, email, password)
        render(result as JSON)
    }

    def listUsers() {
        // Call the UserService to retrieve a list of all users
        List<UserData> users = userService.listUsers()

        // Render the list of users as JSON
        render(users as JSON)
    }
}
