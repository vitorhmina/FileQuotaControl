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
		get "/userType/get/$id"(controller: 'userType', action: 'getUserTypeById')
		put "/userType/update"(controller: 'userType', action: 'updateUserType')
		delete "/userType/delete"(controller: 'userType', action: 'deleteUserType')


		post "/user/create"(controller: 'user', action: 'registerUserByAdmin')
		post "/user/register"(controller: 'user', action: 'registerUser')
		get "/user/get/$id"(controller: 'user', action: 'getUserById')
		get "/user/list"(controller: 'user', action: 'listUsers')
		get "/user/list/$companyId"(controller: 'user', action: 'listCompanyUsers')
		delete "/user/delete/$id"(controller: 'user', action: 'deleteUser')

		post "/company/register"(controller: 'company', action: 'registerCompany')
		get "/company/listAll"(controller: 'company', action: 'listCompanies')
		get "/company/list"(controller: 'company', action: 'listOwnedCompanies')
		put "/company/update"(controller: 'company', action: 'updateCompany')
		put "/company/rename"(controller: 'company', action: 'renameCompany')

		post "/userCompany/create"(controller: 'userCompany', action: 'assignUserRole')
		get "/userCompany/list/$companyId"(controller: 'userCompany', action: 'listCompanyEmployees')
		get "/userCompany/listUserRoles"(controller: 'userCompany', action: 'listUserRoles')

		post "/tag/create"(controller: 'tag', action: 'createTag')
		get "/tag/listAll"(controller: 'tag', action: 'listTags')
		get "/tag/list/$companyId"(controller: 'tag', action: 'listCompanyTags')

		post "/tagAssociation/folderTag"(controller: 'tagAssociation', action: 'assignTagFolder')
		post "/tagAssociation/documentTag"(controller: 'tagAssociation', action: 'assignTagDocument')

		post "/folder/create"(controller: 'folder', action: 'createFolder')
		get "/folder/get/$id"(controller: 'folder', action: 'getFolderById')
		get "/folder/list/$companyId"(controller: 'folder', action: 'listCompanyFolders')

		post "/document/create"(controller: 'document', action: 'createDocument')
		get "/document/get/$id"(controller: 'document', action: 'getDocumentById')
		get "/document/list/$folderId"(controller: 'document', action: 'listFolderDocuments')

		post "/linkable/documentLink"(controller: 'linkable', action: 'generateDocumentLink')
		post "/linkable/folderLink"(controller: 'linkable', action: 'generateFolderLink')
		get "/linkable/list/$folderId"(controller: 'linkable', action: 'listFolderLinks')
		get "/linkable/list/$documentId"(controller: 'linkable', action: 'listDocumentLinks')

	}
}
