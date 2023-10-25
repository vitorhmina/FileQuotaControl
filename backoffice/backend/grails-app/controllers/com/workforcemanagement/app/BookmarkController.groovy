package com.workforcemanagement.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class BookmarkController {
	BookmarkService bookmarkService

	def saveBookmarkSample() {
		Map requestData = request.getJSON() as Map

		String url = requestData.url
		String title = requestData.title

		BookmarkData result = bookmarkService.saveBookmarkSample(url, title)
		render(result as JSON)
	}

	def retrieveBookmarksSample() {
		// For GET Requests Use 'parameter' To Access Provided Data
		// String username = parameter.username

		// For POST Requests Use 'request' To Access Body
		// Map requestData = request.getJSON()

		List<BookmarkData> result = bookmarkService.retrieveBookmarksSample()

		render(result as JSON)
	}
}
