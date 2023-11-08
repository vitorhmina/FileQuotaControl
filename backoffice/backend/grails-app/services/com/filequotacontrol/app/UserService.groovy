package com.filequotacontrol.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class UserService {

    // Service method to create a User
    UserData createUser(String username, String firstName, String lastName, String email, String password) {
        // Log a message indicating the service operation
        log.info("[createUser] Service To Create User")

        // Validate input data
        if (!username || !firstName || !lastName || !email || !password) {
            throw new IllegalArgumentException("User data cannot be null or empty");
        }

        // Create a new User instance and save it
        User newUser = new User(
                username: username,
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password,
                enabled: true,
                token: null,
                tokenLimit: null,
                userTypeId: 2,
        ).save()

        // Verify if the save operation was successful or not
        if (!newUser || !newUser.id) {
            throw new RuntimeException("Failed to save the user");
        }

        // Build UserData and return it
        return buildUserData(newUser)
    }

    // Service method to list Users with User Type
    List<UserData> listUsers() {
        // Log a message indicating the service operation
        log.info("[listUsersWithUserType] Service To List Users with User Type")

        // Retrieve a list of all users from the database
        List<User> users = User.list()

        // Build UserData for each User and store them in a list, including user type
        List<UserData> userDataList = users.collect { user ->
            def userData = buildUserData(user)
            // Fetch the user type using userTypeId
            UserType userType = UserType.get(user.userTypeId)
            userData.userType = userType ? userType.userType : null
            userData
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
