package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class DocumentController implements ApiErrors {

    DocumentService documentService;

    /**
     * Controller method to create a new Document.
     * Expects JSON: { 'name', 'description', 'folderId' }
     * Returns the created DocumentData as JSON.
     */
    def createDocument() {
        try {
            // Access form data directly without manual JSON parsing
            def documentData = new DocumentData(
                    name: params.name,
                    description: params.description
            )

            def folderId = params.folderId.toLong()

            String fileName = params.file.originalFilename
            // Access binary data directly from the 'file' parameter
            byte[] fileContent = params.file.bytes
            log.info("filecontent: " + params.file.originalFilename)
            // Call the DocumentService to create a new Document
            def result = documentService.createDocument(documentData, folderId, fileContent, fileName)


            // Render the result as JSON
            render result as JSON
        } catch (Exception e) {
            log.error("Error creating document:", e)
            // Handle the exception appropriately and return an error response
            render status: 500, contentType: 'application/json', text: '{"error": "Internal Server Error"}'
        }

    }

    /**
     * Controller method to retrieve DocumentData by ID.
     * Path parameter: 'documentId'.
     * Returns DocumentData as JSON.
     */
    def getDocumentById() {
        Long documentId = params.documentId as Long

        log.info("[getDocumentById] Retrieving Document with ID: ${documentId}")

        // Call the DocumentService to get DocumentData by ID
        DocumentData documentData = documentService.getDocumentById(documentId)

        // Render the DocumentData as JSON
        render(documentData as JSON)
    }

    /**
     * Controller method to retrieve a list of Documents in the root folder of a company.
     * Path parameter: 'companyId'.
     * Returns a list of Documents as JSON.
     */
    def listRootFolderDocuments() {
        Long companyId = params.companyId as Long

        log.info("[listRootFolderDocuments] Listing Documents in Root Folder for Company ID: ${companyId}")

        // Call the DocumentService to retrieve a list of documents in the root folder of the company
        List<DocumentData> documents = documentService.listDocumentsInRootFolder(companyId)

        // Render the list of documents as JSON
        render(documents as JSON)
    }

    /**
     * Controller method to retrieve a list of Documents for a specified folder.
     * Path parameter: 'folderId'.
     * Returns a list of Documents as JSON.
     */
    def listFolderDocuments() {
        Long folderId = params.folderId as Long

        log.info("[listFolderDocuments] Listing Documents for Folder ID: ${folderId}")

        // Call the DocumentService to retrieve a list of documents for the specified folder
        List<DocumentData> documents = documentService.listDocumentsByFolder(folderId)

        // Render the list of documents as JSON
        render(documents as JSON)
    }

    /**
     * Controller method to retrieve a list of deleted Documents for a specified folder.
     * Path parameter: 'folderId'.
     * Returns a list of deleted Documents as JSON.
     */
    def listFolderDeletedDocuments() {
        Long folderId = params.folderId as Long

        log.info("[listFolderDeletedDocuments] List Deleted Documents for Folder ID: ${folderId}")

        // Call the DocumentService to retrieve a list of deleted documents for the specified folder
        List<DocumentData> documents = documentService.listDeletedDocumentsByFolder(folderId)

        // Render the list of documents as JSON
        render(documents as JSON)
    }

    /**
     * Controller method to update a Document.
     * Expects JSON: { 'name', 'description' }.
     * Path parameter: 'documentId'.
     * Returns the updated DocumentData as JSON.
     */
    def updateDocument() {
        def requestData = request.getJSON() as Map
        Long documentId = params.documentId as Long
        DocumentData documentData = new DocumentData(
                name: requestData.newName,
                description: requestData.newDescription
        )

        log.info("[updateDocument] Controller method called with documentId: $documentId")

        // Call the DocumentService to update a document
        DocumentData result = documentService.updateDocument(documentId, documentData)

        // Render the updated result as JSON
        render(result as JSON)
    }

    /**
     * Controller method to update the folder location.
     * Expects JSON: { 'newFolderId' }.
     * Returns the updated FolderData as JSON.
     */
    def moveDocument() {
        def requestData = request.getJSON() as Map
        Long documentId = params.documentId as Long
        Long newFolderId = requestData.newFolderId

        log.info("[moveDocument] Controller method called with documentId: $documentId, newFolderId: $newFolderId")

        // Call the DocumentService to update the document location
        DocumentData documentData = documentService.moveDocument(documentId, newFolderId)

        // Render the updated DocumentData as JSON
        render(documentData as JSON)
    }

    /**
     * Controller method to delete a Document by updating its status.
     * Path parameter: 'documentId'.
     * Responds with a success message upon deletion.
     */
    def deleteDocument() {
        Long documentId = params.documentId as Long

        log.info("[deleteDocument] Deleting Document with ID: ${documentId}")

        // Call the DocumentService to delete the document
        DocumentData documentData = documentService.deleteDocument(documentId)

        // Respond with success
        render([message: "Document deleted successfully"] as JSON)
    }

    /**
     * Controller method to archive a Document by updating its status.
     * Path parameter: 'documentId'.
     * Responds with a success message upon archiving.
     */
    def archiveDocument() {
        Long documentId = params.documentId as Long

        log.info("[archiveDocument] Controller method called with documentId: $documentId")

        // Call the DocumentService to archive the document
        DocumentData documentData = documentService.archiveDocument(documentId)

        // Respond with success
        render([message: "Document archived successfully"] as JSON)
    }
}
