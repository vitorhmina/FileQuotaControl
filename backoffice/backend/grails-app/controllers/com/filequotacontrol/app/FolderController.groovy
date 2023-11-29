package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class FolderController {

    FolderService folderService

    // Controller method to create a Folder
    def createFolder() {
        def requestData = request.getJSON() as Map
        FolderData folderData = new FolderData(
                name: requestData.name
        )

        Long companyId = requestData.companyId
        Long folderId = requestData.folderId

        FolderData result = folderService.createFolder(folderData, companyId, folderId)
        render(result as JSON)
    }

    def getFolderById() {
        def id = params.id as Long

        // Call the FolderService to get FolderData by ID
        FolderData folderData = folderService.getFolderById(id)

        // Render the FolderData as JSON
        render(folderData as JSON)
    }

    def listCompanyFolders() {
        def companyId = params.getLong('companyId')

        // Call the FolderService to retrieve a list of folders for the specified company
        List<FolderData> folders = folderService.listFoldersByCompany(companyId)

        // Render the list of folders as JSON
        render(folders as JSON)
    }
}
