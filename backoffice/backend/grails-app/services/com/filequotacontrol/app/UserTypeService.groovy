package com.filequotacontrol.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class UserTypeService {

    // Service method to create a User Type
    UserTypeData createUserType(String userType) {
        // Log a message indicating the service operation
        log.info("[createUserType] Service To Create User Type");

        // Check if the input 'userType' is null or empty and throw an exception if it is
        if (userType == null || userType.isEmpty()) {
            throw new IllegalArgumentException("User type cannot be null or empty");
        }

        // Create a new UserType instance and save it
        UserType newUserType = new UserType([
                userType: userType
        ]).save();

        // Verify if the save operation was successful or not
        if (newUserType == null || newUserType.id == null) {
            throw new RuntimeException("Failed to save the user type");
        }

        // Build UserTypeData and return it
        return buildUserTypeData(newUserType);
    }

    // Service method to get User Type by ID
    UserType getUserTypeById(Long id) {
        // Log a message indicating the service operation
        log.info("[getUserTypeById] Service To Get User Type By ID");

        // Check if the input 'id' is null or less than 1 and throw an exception if it is
        if (id == null || id < 1) {
            throw new IllegalArgumentException("Invalid ID");
        }

        // Retrieve the UserType instance with the given ID from the database
        UserType userType = UserType.get(id);

        // Check if the retrieved UserType instance is null and throw an exception if it is
        if (userType == null) {
            throw new RuntimeException("User type not found");
        }

        // Build UserTypeData and return it
        return userType;
    }

    // Service method to list User Types
    List<UserTypeData> listUserTypes() {
        // Log a message indicating the service operation
        log.info("[lisUserTypes] Service To List User Types")

        // Retrieve a list of all user types from the database
        List<UserType> userTypes = UserType.list()

        // Sort the userTypes list by id
        userTypes.sort { it.id }

        // Build UserTypeData for each UserType and store them in a list
        List<UserTypeData> userTypeDataList = userTypes.collect { buildUserTypeData(it) }

        return userTypeDataList
    }


    // Service method to update a User Type
    UserTypeData updateUserType(Long userTypeId, String newType) {
        // Check if the user type exists
        UserType userType = UserType.get(userTypeId)
        if (userType == null) {
            throw new IllegalArgumentException("User type with id $userTypeId does not exist")
        }

        // Update the user type
        userType.userType = newType
        userType.save(flush: true)

        // Return the updated UserTypeData
        return buildUserTypeData(userType)
    }

    // Service method to delete a User Type
    void deleteUserType(Long userTypeId) {
        // Check if the user type exists
        UserType userType = UserType.get(userTypeId)
        if (userType == null) {
            throw new IllegalArgumentException("User type with id $userTypeId does not exist")
        }

        // Delete the user type
        userType.delete()
    }

    // A private method to build UserTypeData from UserType
    private static buildUserTypeData(UserType userType) {
        // Verify if the input userType is not null
        if (userType == null) {
            throw new IllegalArgumentException("User type is null");
        }

        // Build UserTypeData and return it
        return new UserTypeData(userType);
    }
}
