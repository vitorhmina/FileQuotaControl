package com.filequotacontrol.app

// Exceptions the controllers turn into HTTP status codes (see ApiErrors). Before these, every
// failure came back as a 500.

class NotFoundException extends RuntimeException {
	NotFoundException(String message) { super(message) }
}

class AccessDeniedException extends RuntimeException {
	AccessDeniedException(String message) { super(message) }
}

class QuotaExceededException extends RuntimeException {
	QuotaExceededException(String message) { super(message) }
}

class LoginFailedException extends RuntimeException {
	LoginFailedException(String message) { super(message) }
}
