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

    // Service method to register a User by Admin
    UserData registerUserByAdmin(UserData userData, String password, Long userTypeId) {
        log.info("[createUser] Service To Register User with user type ID: ${userTypeId}")

        User newUser = userService.createUser(userData, password)

        UserType userType = userTypeService.getUserTypeById(userTypeId)
        if (userType == null) {
            log.error("User type with ID $userTypeId not found")
            throw new RuntimeException("User type not found: $userTypeId")
        }

        newUser.userType = userType
        newUser.save()

        return buildUserData(newUser)
    }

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

    // Service method to get User by ID
    User getUserById(Long id) {
        // Log a message indicating the service operation
        log.info("[getUserById] Service To Get User By ID");


        // Check if the input 'id' is null or less than 1 and throw an exception if it is
        if (id == null || id < 1) {
            throw new IllegalArgumentException("Invalid ID");
        }

        // Retrieve the UserType instance with the given ID from the database
        User user = User.get(id);

        // Check if the retrieved User instance is null and throw an exception if it is
        if (user == null) {
            throw new RuntimeException("User not found");
        }

        // Return the user object
        return user;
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

    // Service method to delete a User
    void deleteUser(Long id) {
        // Check if the user exists
        User user = userService.getUserById(id)
        if (user == null) {
            throw new IllegalArgumentException("User with id $id does not exist")
        }

        // Delete the user
        log.info("Deleting user with ID: $id")
        log.info("Type of ID: ${id.getClass().name}")
        log.info("user: $user")
        User.withTransaction { status ->
            try {
                user.delete(flush: true)
            } catch (Exception e) {
                log.error("Exception during user deletion", e)
                status.setRollbackOnly()  // Rollback the transaction if an exception occurs
                throw new RuntimeException("Failed to delete the user", e)
            }
        }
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

    // Update

    // Inside your UserService class

    UserData updateUser(Long userId, String username, String firstName, String lastName, String email, Long userTypeId) {
        // Retrieve the user from the database using the provided userId
        User user = getUserById(userId)

        // Update user properties
        user.username = username
        user.firstName = firstName
        user.lastName = lastName
        user.email = email

        // Retrieve user type from the userTypeId
        UserType userType = userTypeService.getUserTypeById(userTypeId)
        if (userType == null) {
            throw new RuntimeException("User type not found: $userTypeId")
        }

        user.userType = userType

        // Save the updated user within a transaction
        User.withTransaction { status ->
            try {
                user.save(flush: true)

                // Return the updated UserData
                return buildUserData(user)
            } catch (Exception e) {
                log.error("Exception during user update", e)
                status.setRollbackOnly()  // Rollback the transaction if an exception occurs
                throw new RuntimeException("Failed to update the user", e)
            }
        }
    }
}
