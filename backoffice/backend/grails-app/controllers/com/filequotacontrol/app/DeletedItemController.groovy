package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class DeletedItemController implements ApiErrors {

    DeletedItemService deletedItemService

    /**
     * Controller method to list deleted Folders with active Parent Folder.
     * Path parameter: 'companyId'.
     * Returns a list of deleted Folders with active Parent Folder as JSON.
     */
    def listDeletedFoldersWithActiveFolder() {
        Long companyId = params.companyId as Long

        log.info("[listDeletedFoldersWithActiveFolder] Controller method called with companyId: $companyId")

        // Call the DeletedItemService to list deleted Folders with active Parent Folder
        List<FolderData> deletedFolders = deletedItemService.listDeletedFoldersWithActiveFolder(companyId)

        // Render the list of deleted Folders as JSON
        render(deletedFolders as JSON)
    }

    /**
     * Controller method to list deleted Documents with active Folder.
     * Path parameter: 'companyId'.
     * Returns a list of deleted Documents with active Folder as JSON.
     */
    def listDeletedDocumentsWithActiveFolder() {
        Long companyId = params.companyId as Long

        log.info("[listDeletedDocumentsWithActiveFolder] Controller method called with companyId: $companyId")

        // Call the DeletedItemService to list deleted Documents with active Folder
        List<DocumentData> deletedDocuments = deletedItemService.listDeletedDocumentsWithActiveFolder(companyId)

        // Render the list of deleted Documents as JSON
        render(deletedDocuments as JSON)
    }

    /**
     * Controller method to list deleted Folders by Parent Folder.
     * Path parameter: 'folderId'.
     * Returns a list of deleted Folders as JSON.
     */
    def listDeletedFoldersByFolder() {
        Long folderId = params.folderId as Long

        log.info("[listDeletedFoldersByFolder] Controller method called with folderId: $folderId")

        // Call the DeletedItemService to list deleted Folders by Parent Folder
        List<FolderData> deletedFolders = deletedItemService.listDeletedFoldersByFolder(folderId)

        // Render the list of deleted Folders as JSON
        render(deletedFolders as JSON)
    }

    /**
     * Controller method to list deleted Documents by Folder.
     * Path parameter: 'folderId'.
     * Returns a list of deleted Documents as JSON.
     */
    def listDeletedDocumentsByFolder() {
        Long folderId = params.folderId as Long

        log.info("[listDeletedDocumentsByFolder] Controller method called with folderId: $folderId")

        // Call the DeletedItemService to list deleted Documents by Folder
        List<DocumentData> deletedDocuments = deletedItemService.listDeletedDocumentsByFolder(folderId)

        // Render the list of deleted Documents as JSON
        render(deletedDocuments as JSON)
    }

    /**
     * Controller method to restore a deleted Folder to an active state.
     * Path parameter: 'folderId'.
     * Returns a success message as JSON.
     */
    def restoreFolderToActive() {
        Long folderId = params.folderId as Long

        log.info("[restoreFolderToActive] Controller method called with folderId: $folderId")

        // Call the DeletedItemService to restore the deleted Folder to an active state
        deletedItemService.restoreFolderToActive(folderId)

        // Render a success message as JSON
        render([message: "Folder with ID $folderId restored to ACTIVE state"] as JSON)
    }

    /**
     * Controller method to restore a deleted Document to an active state.
     * Path parameter: 'documentId'.
     * Returns a success message as JSON.
     */
    def restoreDocumentToActive() {
        Long documentId = params.documentId as Long

        log.info("[restoreDocumentToActive] Controller method called with documentId: $documentId")

        // Call the DeletedItemService to restore the deleted Document to an active state
        deletedItemService.restoreDocumentToActive(documentId)

        // Render a success message as JSON
        render([message: "Document with ID $documentId restored to ACTIVE state"] as JSON)
    }
}
