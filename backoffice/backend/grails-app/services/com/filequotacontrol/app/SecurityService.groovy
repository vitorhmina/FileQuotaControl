package com.filequotacontrol.app

import groovy.util.logging.Slf4j
import org.springframework.web.context.request.RequestAttributes
import org.springframework.web.context.request.RequestContextHolder

@Slf4j("log")
class SecurityService {
	static final String CURRENT_USER = 'currentUser'

	// Finds the user for the request's token. The token has to belong to an enabled user and
	// still be within the day it's valid for.
	User authenticate(Object request) {
		String token = request.getHeader('Authorization')?.replace('Bearer ', '')
		if (!token) {
			return null
		}
		return User.findByTokenAndTokenLimitGreaterThanAndEnabled(token, new Date(), true)
	}

	// The user the interceptor found for this request. Each request has its own, so two people
	// logged in at once don't see each other's companies.
	User currentUser() {
		RequestAttributes attributes = RequestContextHolder.getRequestAttributes()
		return attributes?.getAttribute(CURRENT_USER, RequestAttributes.SCOPE_REQUEST) as User
	}

	boolean isAdmin(User user) {
		return user?.userType?.userType == 'ADMIN'
	}

	// Stops users from reaching another company's folders, files and tags by changing an id in
	// the URL. Admins can see every company. ownerOnly is for renaming or deleting the company
	// and managing who's in it.
	void checkAccess(Company company, boolean ownerOnly = false) {
		if (company == null) {
			throw new NotFoundException("Company not found")
		}
		User user = currentUser()
		if (isAdmin(user)) {
			return
		}
		UserCompany membership = UserCompany.findByUserAndCompany(user, company)
		if (!membership || (ownerOnly && membership.role != 'Owner')) {
			throw new AccessDeniedException("No access to company ${ company.id }")
		}
	}
}
