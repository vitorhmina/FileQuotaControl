package com.workforcemanagement.app

class UserData {
	String username
	String firstName
	String lastName
	String email
	String token

	UserData(User user) {
		this.username = user.username
		this.firstName = user.firstName
		this.lastName = user.lastName
		this.email = user.email
		this.token = user.token
	}
}
