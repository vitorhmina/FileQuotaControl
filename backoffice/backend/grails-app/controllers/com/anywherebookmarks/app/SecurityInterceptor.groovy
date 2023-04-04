package com.anywherebookmarks.app

import io.micronaut.http.HttpStatus

class SecurityInterceptor {
	SecurityService securityService

	SecurityInterceptor() {
		match(controller: 'bookmarks', action: 'saveBookmarksSample')
		match(controller: 'bookmarks', action: 'retrieveBookmarksSample')
	}

	boolean before() {
		if (!securityService.authorized(request)) {
			response.status = HttpStatus.UNAUTHORIZED.value()
			return false
		}
		return true
	}

	boolean after() { true }
}
