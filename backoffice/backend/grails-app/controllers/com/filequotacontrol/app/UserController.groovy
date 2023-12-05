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

    def deleteUser() {
        def id = params.id as Long

        // Call the UserService to delete the user by ID
        userService.deleteUser(id)

        // Return a JSON response indicating success or handle it as needed
        render([message: "User deleted successfully"] as JSON)
    }

    // Controller action to update a user
    def updateUser() {
        // Parse JSON request data
        Map requestData = request.getJSON() as Map

        // Extract user update data from the request
        Long userId = requestData.userId
        String username = requestData.username
        String firstName = requestData.firstName
        String lastName = requestData.lastName
        String email = requestData.email
        Long userTypeId = requestData.userTypeId

        try {
            // Call the UserService to update the user

            UserData result = userService.updateUser(userId, username, firstName, lastName, email, userTypeId)

            // Render the updated UserData as JSON
            render(result as JSON)
        } catch (Exception e) {
            // Handle any exceptions that may occur during the update
            log.error("Exception during user update", e)
            render([error: "Failed to update user: ${e.message}"] as JSON)
        }
    }
}
