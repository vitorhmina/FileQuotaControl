package com.anywherebookmarks.app

import groovy.util.logging.Slf4j
import org.springframework.beans.factory.annotation.Value

@Slf4j("log")
class SecurityService {
	@Value('${anywherebooksmarks.token}')
	String token

	boolean authorized(Object request) {
		// Check If Incoming Request Has Token In Header
		// return request?.getHeader("Authorization") == "Bearer ${token.trim()}"
		return true
	}
}
