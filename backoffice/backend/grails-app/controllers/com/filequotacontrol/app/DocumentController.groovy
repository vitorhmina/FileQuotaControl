package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class DocumentController {

    DocumentService documentService;

    // Controller method to create a Document
    def createDocument() {
        def requestData = request.getJSON() as Map
        DocumentData documentData = new DocumentData(
                title: requestData.title,
                description: requestData.description
        )

        Long folderId = requestData.folderId

        DocumentData result = documentService.createDocument(documentData, folderId)
        render(result as JSON)
    }

    def getDocumentById() {
        def id = params.id as Long

        // Call the FolderService to get DocumentData by ID
        DocumentData documentData = documentService.getDocumentById(id)

        // Render the DocumentData as JSON
        render(documentData as JSON)
    }

    def listFolderDocuments() {
        def folderId = params.getLong('folderId')

        // Call the DocumentService to retrieve a list of documents for the specified folder
        List<DocumentData> documents = documentService.listDocumentsByFolder(folderId)

        // Render the list of documents as JSON
        render(documents as JSON)
    }
}
