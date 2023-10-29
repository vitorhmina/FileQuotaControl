package com.filequotacontrol.app

class User {
	Long id
	String username
	String firstName
	String lastName
	String email
	String password
	Boolean enabled
	String token
	Date tokenLimit
	Long userTypeId
	UserType userType

	static constraints = {
		id generator: 'assigned'
		username blank: false, nullable: false, unique: true
		firstName blank: false, nullable: false
		lastName blank: false, nullable: false
		email blank: false, nullable: false, unique: true
		password blank: false, nullable: false
		enabled nullable: true
		token nullable: true
		tokenLimit nullable: true
		userTypeId blank: false, nullable: false
	}

	static mapping = {
		id column: 'id', generator: 'identity'
		username column: 'username'
		firstName column: 'first_name'
		lastName column: 'last_name'
		email column: 'email'
		password column: 'password'
		enabled column: 'enabled'
		token column: 'token'
		tokenLimit column: 'token_limit'
		userTypeId column: 'user_type_id'
		userType column: 'userTypeId', joinTable: [name: 'USER_TYPE', key: 'id']
		version false
	}
}
