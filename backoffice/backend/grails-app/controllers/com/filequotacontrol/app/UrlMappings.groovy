package com.filequotacontrol.app

class UrlMappings {
	static mappings = {
		get "/"(controller: 'application', action: 'index')
		post "/login"(controller: 'authentication', action: 'login')
		delete "/logout"(controller: 'authentication', action: 'logout')

		post "/bookmark/create-bookmark"(controller: 'bookmark', action: 'saveBookmarkSample')
		get "/bookmark/all-bookmarks"(controller: 'bookmark', action: 'retrieveBookmarksSample')

		post "/userType/create"(controller: 'userType', action: 'createUserType')
		get "/userType/list"(controller: 'userType', action: 'listUserTypes')
		get "/userType/get/$id"(controller: 'userType', action: 'getUserTypebyId')
		put "/userType/update"(controller: 'userType', action: 'updateUserType')
		delete "/userType/delete"(controller: 'userType', action: 'deleteUserType')

		post "/user/register"(controller: 'user', action: 'registerUser')
		get "/user/list"(controller: 'user', action: 'listUsers')

		post "/company/register"(controller: 'company', action: 'registerCompany')
		get "/company/listAll"(controller: 'company', action: 'listCompanies')
		get "/company/list"(controller: 'company', action: 'listOwnedCompanies')
		put "/company/update"(controller: 'company', action: 'updateCompany')
		put "/company/rename"(controller: 'company', action: 'RenameCompany')
	}
}
