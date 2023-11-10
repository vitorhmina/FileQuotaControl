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

    def listUsers() {
        // Call the UserService to retrieve a list of all users
        List<UserData> users = userService.listUsers()

        // Render the list of users as JSON
        render(users as JSON)
    }
}
