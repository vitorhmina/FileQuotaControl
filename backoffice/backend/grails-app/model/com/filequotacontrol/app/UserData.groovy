package com.filequotacontrol.app

class UserData {
	Long userId
	String username
	String firstName
	String lastName
	String email
	String password
	Boolean enabled
	String token
	Long userTypeId
	String userType

	UserData() {

	}

	UserData(User user) {
		this.username = user.username
		this.firstName = user.firstName
		this.lastName = user.lastName
		this.email = user.email
		this.password = user.password
		this.enabled = user.enabled
		this.userType = user.userType.userType
		this.token = user.token
		this.userTypeId = user.userTypeId
		this.userId = user.id

	}
}
