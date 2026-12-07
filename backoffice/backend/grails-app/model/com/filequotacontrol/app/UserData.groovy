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

	// The token is only sent back when logging in. Lists of users used to include everyone's
	// token, which was enough to act as any of them.
	UserData(User user, boolean withToken = false) {
		this.username = user.username
		this.firstName = user.firstName
		this.lastName = user.lastName
		this.email = user.email
		this.password = user.password
		this.enabled = user.enabled
		this.userType = user.userType.userType
		this.token = withToken ? user.token : null
		this.userTypeId = user.userTypeId
		this.userId = user.id

	}
}
