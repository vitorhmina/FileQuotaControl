package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class ArchivedItemController implements ApiErrors {

    ArchivedItemService archivedItemService

    /**
     * Controller method to list archived Folders with active Parent Folder.
     * Path parameter: 'companyId'.
     * Returns a list of archived Folders with active Parent Folder as JSON.
     */
    def listArchivedFoldersWithActiveFolder() {
        Long companyId = params.companyId as Long

        log.info("[listArchivedFoldersWithActiveFolder] Controller method called with companyId: $companyId")

        // Call the ArchivedItemService to list archived Folders with active Parent Folder
        List<FolderData> archivedFolders = archivedItemService.listArchivedFoldersWithActiveFolder(companyId)

        // Render the list of archived Folders as JSON
        render(archivedFolders as JSON)
    }

    /**
     * Controller method to list archived Documents with active Folder.
     * Path parameter: 'companyId'.
     * Returns a list of archived Documents with active Folder as JSON.
     */
    def listArchivedDocumentsWithActiveFolder() {
        Long companyId = params.companyId as Long

        log.info("[listArchivedDocumentsWithActiveFolder] Controller method called with companyId: $companyId")

        // Call the ArchivedItemService to list archived Documents with active Folder
        List<DocumentData> archivedDocuments = archivedItemService.listArchivedDocumentsWithActiveFolder(companyId)

        // Render the list of archived Documents as JSON
        render(archivedDocuments as JSON)
    }

    /**
     * Controller method to list archived Folders by Parent Folder.
     * Path parameter: 'folderId'.
     * Returns a list of archived Folders as JSON.
     */
    def listArchivedFoldersByFolder() {
        Long folderId = params.folderId as Long

        log.info("[listArchivedFoldersByFolder] Controller method called with folderId: $folderId")

        // Call the ArchivedItemService to list archived Folders by Parent Folder
        List<FolderData> archivedFolders = archivedItemService.listArchivedFoldersByFolder(folderId)

        // Render the list of archived Folders as JSON
        render(archivedFolders as JSON)
    }

    /**
     * Controller method to list archived Documents by Folder.
     * Path parameter: 'folderId'.
     * Returns a list of archived Documents as JSON.
     */
    def listArchivedDocumentsByFolder() {
        Long folderId = params.folderId as Long

        log.info("[listArchivedDocumentsByFolder] Controller method called with folderId: $folderId")

        // Call the ArchivedItemService to list archived Documents by Folder
        List<DocumentData> archivedDocuments = archivedItemService.listArchivedDocumentsByFolder(folderId)

        // Render the list of archived Documents as JSON
        render(archivedDocuments as JSON)
    }
}
