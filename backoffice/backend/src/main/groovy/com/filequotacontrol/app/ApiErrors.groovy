package com.filequotacontrol.app

import grails.converters.JSON

// Grails calls these handlers when a controller action throws, so every controller that
// implements this answers with the right status and a short message
trait ApiErrors {
	def handleNotFound(NotFoundException e) {
		error(404, e)
	}

	def handleAccessDenied(AccessDeniedException e) {
		error(403, e)
	}

	def handleQuotaExceeded(QuotaExceededException e) {
		error(413, e)
	}

	def handleLoginFailed(LoginFailedException e) {
		error(401, e)
	}

	def handleBadRequest(IllegalArgumentException e) {
		error(400, e)
	}

	private void error(int status, Exception e) {
		response.status = status
		render([message: e.message] as JSON)
	}
}
