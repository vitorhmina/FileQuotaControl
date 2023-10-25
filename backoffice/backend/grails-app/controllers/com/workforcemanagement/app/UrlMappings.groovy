package com.workforcemanagement.app

class UrlMappings {
	static mappings = {
		get "/"(controller: 'application', action: 'index')
		post "/login"(controller: 'authentication', action: 'login')
		delete "/logout"(controller: 'authentication', action: 'logout')

		post "/bookmark/create-bookmark"(controller: 'bookmark', action: 'saveBookmarkSample')
		get "/bookmark/all-bookmarks"(controller: 'bookmark', action: 'retrieveBookmarksSample')
	}
}
