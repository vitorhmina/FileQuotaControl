package com.filequotacontrol.app

import javax.servlet.http.HttpServletResponse

class SecurityInterceptor {
	SecurityService securityService

	// Things only an administrator can do: user types, creating users and companies for other
	// people, and seeing or disabling every user, company and tag
	static final Map<String, List<String>> ADMIN_ONLY = [
		userType: ['createUserType', 'updateUserType', 'deleteUserType'],
		user    : ['registerUserByAdmin', 'listUsers', 'deleteUser'],
		company : ['registerCompanyByAdmin', 'listCompanies'],
		tag     : ['listTags'],
	]

	// Users can read and change their own account; an admin can do it for anyone
	static final List<String> OWN_ACCOUNT_ONLY = ['getUserById', 'updateUser']

	SecurityInterceptor() {
		// Every endpoint needs a valid token, except logging in, signing up and public links.
		// Before, this only matched a "bookmark" controller left over from the template, so
		// nothing was protected.
		matchAll()
			.excludes(controller: 'application')
			.excludes(controller: 'authentication', action: 'login')
			.excludes(controller: 'user', action: 'registerUser')
			.excludes(controller: 'linkable', action: 'downloadPublicLinkable')
	}

	boolean before() {
		User user = securityService.authenticate(request)
		if (!user) {
			response.status = HttpServletResponse.SC_UNAUTHORIZED
			return false
		}
		boolean admin = securityService.isAdmin(user)
		if (ADMIN_ONLY[controllerName]?.contains(actionName) && !admin) {
			response.status = HttpServletResponse.SC_FORBIDDEN
			return false
		}
		if (controllerName == 'user' && actionName in OWN_ACCOUNT_ONLY && !admin && params.long('userId') != user.id) {
			response.status = HttpServletResponse.SC_FORBIDDEN
			return false
		}
		request.setAttribute(SecurityService.CURRENT_USER, user)
		return true
	}

	boolean after() { true }
}
