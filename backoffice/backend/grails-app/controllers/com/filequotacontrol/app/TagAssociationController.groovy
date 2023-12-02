package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class TagAssociationController {

    TagAssociationService tagAssociationService;

    // Controller method to assign a tag to a folder
    def assignTagFolder() {
        def requestData = request.getJSON() as Map

        Long tagId = requestData.tagId
        Long folderId = requestData.folderId

        TagAssociationData result = tagAssociationService.assignTagFolder(tagId, folderId)
        render(result as JSON)
    }

    // Controller method to assign a tag to a document
    def assignTagDocument() {
        def requestData = request.getJSON() as Map

        Long tagId = requestData.tagId
        Long documentId = requestData.documentId

        TagAssociationData result = tagAssociationService.assignTagDocument(tagId, documentId)
        render(result as JSON)
    }
}
