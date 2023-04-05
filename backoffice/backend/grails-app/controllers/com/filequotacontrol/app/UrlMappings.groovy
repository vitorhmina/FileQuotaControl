package com.filequotacontrol.app

class UrlMappings {
	static mappings = {
		get "/"(controller: 'application', action: 'index')
		post "/bookmark/create-bookmark"(controller: 'bookmark', action: 'saveBookmarkSample')
		get "/bookmark/all-bookmarks"(controller: 'bookmark', action: 'retrieveBookmarksSample')
	}
}
