package com.filequotacontrol.app

import grails.gorm.transactions.Transactional
import groovy.time.TimeCategory
import groovy.util.logging.Slf4j
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder

import java.security.SecureRandom

@Slf4j("log")
@Transactional
class AuthenticationService {
	BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder(10, new SecureRandom())

	// Login
	UserData login(String username, String password) {
		log.info("[login] Attempting Login For User [$username]")

		// The same answer for an unknown user and a wrong password, so the login form can't be
		// used to find out which usernames exist
		User user = User.findByUsernameAndEnabled(username, true)
		if (!user || !passwordEncoder.matches(password, user.password)) {
			throw new LoginFailedException("Wrong username or password")
		}

		// A new random token for each login, valid for a day. Requests send it in the
		// Authorization header and SecurityInterceptor looks the user up by it.
		user.token = UUID.randomUUID().toString()
		use(TimeCategory) {
			user.tokenLimit = new Date() + 1.day
		}
		user.save(flush: true, failOnError: true)

		// The only response that includes the token
		return new UserData(user, true)
	}

	// Logout
	void logout(String token) {
		log.info("[logout] Logout For User With Token [$token]")

		User user = User.findByTokenAndEnabled(token, true)
		if (user) {
			user.token = null
			user.tokenLimit = null
			user.save(flush: true, failOnError: true)
		} else {
			log.warn("[logout] User With Token [$token] Was Not Found")
		}
	}
}
