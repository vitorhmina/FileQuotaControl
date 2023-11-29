package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class LinkableController {

    LinkableService linkableService;

    // Controller method to generate a link for a document
    def generateDocumentLink() {
        def requestData = request.getJSON() as Map

        Long interval = requestData.interval
        Long documentId = requestData.documentId

        LinkableData result = linkableService.generateDocumentLink(interval, documentId)
        render(result as JSON)
    }

    // Controller method to generate a link for a folder
    def generateFolderLink() {
        def requestData = request.getJSON() as Map

        Integer interval = requestData.interval
        Long folderId = requestData.folderId

        LinkableData result = linkableService.generateFolderLink(interval, folderId)
        render(result as JSON)
    }
}
