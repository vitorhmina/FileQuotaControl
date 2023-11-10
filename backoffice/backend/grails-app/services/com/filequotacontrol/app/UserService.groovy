package com.filequotacontrol.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class UserService {

    UserTypeService userTypeService;
    UserService userService;
    User loggedInUser = AuthenticationService.getLoggedInUser();

    // Service method to register a User
    UserData registerUser(UserData userData, String password) {
        // Log a message indicating the service operation
        log.info("[createUser] Service To Register User")

        User newUser = userService.createUser(userData, password)

        try {
            newUser.userType = userTypeService.getUserTypeById(2);
            newUser.save();

            // Verify if the save operation was successful or not
            if (!newUser || !newUser.id) {
                log.error("Failed to save the user: $newUser")
                throw new RuntimeException("Failed to save the user");
            }

            // Build UserData and return it
            return buildUserData(newUser)
        } catch (Exception e) {
            log.error("Exception during user registration", e)
            throw new RuntimeException("Failed to save the user", e)
        }
    }

//    /create by admin
//    {
//        User /createUser = /createUser
//        /createUser.userTypeId= variable
//        /createUser.save()
//
//        buildUserData(/createUser)
//    }

    // Service method to create a User object
    User createUser(UserData userData, String password) {
        // Log a message indicating the service operation
        log.info("[createUser] Service To Create User")

        // Validate input data
        if (!userData.username || !userData.firstName || !userData.lastName || !userData.email || !password) {
            throw new IllegalArgumentException("User data cannot be null or empty");
        }

        // Create a new User instance
        User newUser = new User(
                username: userData.username,
                firstName: userData.firstName,
                lastName: userData.lastName,
                email: userData.email,
                password: password,
                enabled: true,
                token: null,
                tokenLimit: null,
                userType: null,
        )

        // Return User Instance
        return newUser
    }

    // Service method to list Users
    List<UserData> listUsers() {
        // Log a message indicating the service operation
        log.info("[listUsers] Service To List Users")

        // Retrieve a list of all users from the database
        List<User> users = User.list()

        // Build UserData for each User and store them in a list
        List<UserData> userDataList = users.collect { user ->
            buildUserData(user)
        }

        return userDataList
    }

    // Service method to update a User
    UserData updateUser(Long userId, String username, String firstName, String lastName, String email, String password) {
        // Check if the user exists
        User user = User.get(userId)
        if (user == null) {
            throw new IllegalArgumentException("User with id $userId does not exist")
        }

        // Update the user
        user.username = username
        user.firstName = firstName
        user.lastName = lastName
        user.email = email
        user.password = password
        user.save(flush: true)

        // Return the updated UserData
        return buildUserData(user)
    }

    // Service method to delete a User
    void deleteUser(Long userId) {
        // Check if the user exists
        User user = User.get(userId)
        if (user == null) {
            throw new IllegalArgumentException("User with id $userId does not exist")
        }

        // Delete the user
        user.delete()
    }

    // A private method to build UserData from User
    private static buildUserData(User user) {
        // Verify if the input user is not null
        if (user == null) {
            throw new IllegalArgumentException("User is null");
        }

        // Build UserData and return it
        return new UserData(user);
    }
}
