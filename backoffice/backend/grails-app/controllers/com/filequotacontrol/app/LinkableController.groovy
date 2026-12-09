package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class LinkableController implements ApiErrors {

    LinkableService linkableService;

    // Controller method to generate a public link for a document
    def generatePublicDocumentLink() {
        def requestData = request.getJSON() as Map

        Integer interval = requestData.interval
        Long documentId = requestData.documentId

        LinkableData result = linkableService.generatePublicDocumentLink(interval, documentId)
        render(result as JSON)
    }

    // Controller method to generate a public link for a folder
    def generatePublicFolderLink() {
        def requestData = request.getJSON() as Map

        Integer interval = requestData.interval
        Long folderId = requestData.folderId

        LinkableData result = linkableService.generatePublicFolderLink(interval, folderId)
        render(result as JSON)
    }

    // Controller method to generate a company link for a document
    def generateCompanyDocumentLink() {
        def requestData = request.getJSON() as Map

        Integer interval = requestData.interval
        Long documentId = requestData.documentId
        Long companyId = requestData.companyId

        LinkableData result = linkableService.generateCompanyDocumentLink(interval, documentId, companyId)
        render(result as JSON)
    }

    // Controller method to generate a company link for a folder
    def generateCompanyFolderLink() {
        def requestData = request.getJSON() as Map

        Integer interval = requestData.interval
        Long folderId = requestData.folderId
        Long companyId = requestData.companyId

        LinkableData result = linkableService.generateCompanyFolderLink(interval, folderId, companyId)
        render(result as JSON)
    }

    /**
     * Controller method to retrieve LinkableData by ID.
     * Path parameter: 'linkableId'.
     * Returns LinkableData as JSON.
     */
    def getLinkableById() {
        Long linkableId = params.linkableId as Long

        log.info("[getLinkableById] Controller method called with linkableId: $linkableId")

        // Call the FolderService to get LinkableData by ID
        LinkableData linkableData = linkableService.getLinkableById(linkableId)

        // Render the LinkableData as JSON
        render(linkableData as JSON)
    }


    def listFolderLinks() {
        Long folderId = params.getLong('folderId')

        // Call the LinkableService to retrieve a list of linkables for the specified folder
        List<LinkableData> links = linkableService.listFolderLinks(folderId)

        // Render the list of links as JSON
        render(links as JSON)
    }

    def listDocumentLinks() {
        Long documentId = params.getLong('documentId')

        // Call the LinkableService to retrieve a list of linkables for the specified document
        List<LinkableData> links = linkableService.listDocumentLinks(documentId)

        // Render the list of links as JSON
        render(links as JSON)
    }

    // Controller method to delete a linkable by ID
    def deleteLinkableById() {
        Long linkableId = params.linkableId as Long

        linkableService.deleteLinkableById(linkableId)
        render(status: 200, text: "Linkable with ID ${linkableId} deleted successfully")
    }

    // Controller method to download a folder or document based on the public link
    def downloadPublicLinkable() {

        String publicLink = params.publicLink

        send(linkableService.downloadPublicLinkable(publicLink))
    }

    // Controller method to download a folder or document based on the company link
    def downloadCompanyLinkable() {
        String publicLink = params.publicLink
        Long companyId = params.companyId as Long

        log.info("[downloadCompanyLinkable] Controller method called with companyId: ${companyId}")


        send(linkableService.downloadCompanyLinkable(publicLink, companyId))
    }

    // Streams the file instead of loading it all into memory, and quotes the name so names with
    // spaces or commas come through whole
    private void send(DownloadFile download) {
        try {
            String encoded = URLEncoder.encode(download.name, 'UTF-8').replace('+', '%20')
            response.contentType = 'application/octet-stream'
            response.setHeader('Content-Disposition', "attachment; filename*=UTF-8''${encoded}")
            response.contentLengthLong = download.file.length()
            download.file.withInputStream { response.outputStream << it }
            response.outputStream.flush()
        } finally {
            if (download.temporary) {
                download.file.delete()
            }
        }
    }
}
