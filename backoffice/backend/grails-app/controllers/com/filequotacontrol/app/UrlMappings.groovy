package com.filequotacontrol.app

class UrlMappings {
	static mappings = {
		get "/"(controller: 'application', action: 'index')
		post "/login"(controller: 'authentication', action: 'login')
		delete "/logout"(controller: 'authentication', action: 'logout')

		post "/bookmark/create-bookmark"(controller: 'bookmark', action: 'saveBookmarkSample')
		get "/bookmark/all-bookmarks"(controller: 'bookmark', action: 'retrieveBookmarksSample')

		post "/userType/create-user-type"(controller: 'userType', action: 'createUserType')
		get "/userType/list-user-types"(controller: 'userType', action: 'listUserTypes')
		put "/userType/update-user-type"(controller: 'userType', action: 'updateUserType')
		delete "/userType/delete-user-type"(controller: 'userType', action: 'deleteUserType')

		post "/user/create-user"(controller: 'user', action: 'createUser')
		get "/user/list-users"(controller: 'user', action: 'listUsers')
	}
}
