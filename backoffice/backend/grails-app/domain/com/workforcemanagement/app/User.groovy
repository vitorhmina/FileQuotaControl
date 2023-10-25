package com.workforcemanagement.app

class User {
	String username
	String firstName
	String lastName
	String email
	String password
	String address
	boolean enabled
	String token
	Date tokenLimit
	String userUpdated
	Date dateUpdated

	static constraints = {
		username blank: false, nullable: false
		firstName blank: false, nullable: false
		lastName blank: false, nullable: false
		email blank: false, nullable: false
		password blank: false, nullable: false
		address blank: false, nullable: true
		token blank: false, nullable: true
		tokenLimit nullable: true
	}

	static mapping = {
		table 'USER'
		version false
	}
}
