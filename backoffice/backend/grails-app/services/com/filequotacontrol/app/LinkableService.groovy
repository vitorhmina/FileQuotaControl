package com.filequotacontrol.app

import groovy.util.logging.Slf4j
import groovy.time.TimeCategory

@Slf4j("log")
class LinkableService {

    FolderService folderService;
    DocumentService documentService;
    LinkableService linkableService;

    // Service method to generate a Link for a Document
    LinkableData generateDocumentLink(Integer interval, Long documentId) {
        log.info("[generateDocumentLink] Service To Generate a Link for Document ID: ${documentId}")

        Document document = documentService.getDocumentById(documentId)
        if (document == null) {
            log.error("Document with ID $documentId not found")
            throw new RuntimeException("Document not found: $documentId")
        }

        Linkable newLinkable = linkableService.createLink()

        // Generate publicLink Limit
        use(TimeCategory) {
            newLinkable.publicLinkExpiration = new Date() + interval.day
        }
        newLinkable.document = document;

        return buildLinkableData(newLinkable)
    }

    // Service method to generate a Link for a Folder
    LinkableData generateFolderLink(Integer interval, Long folderId) {
        log.info("[generateFolderLink] Service To Generate a Link for Folder ID: ${folderId}")

        Folder folder = Folder.get(folderId)
        if (folder == null) {
            log.error("Folder with ID $folderId not found")
            throw new RuntimeException("Folder not found: $folderId")
        }

        Linkable newLinkable = linkableService.createLink()

        log.info("Interval: $interval")

        // Generate publicLink Limit
        use(TimeCategory) {
            log.info("Calculating expiration date using interval: $interval")
            log.info("Current date: ${new Date()}")
            log.info("Interval days: ${interval.day}")
            newLinkable.publicLinkExpiration = new Date() + interval.day
        }

        newLinkable.folder = folder;

        return buildLinkableData(newLinkable)
    }

    // Service method to create a Tag
    Linkable createLink() {
        log.info("[createTag] Service To Create Linkable")

        // Generate a random unique link using UUID
        String randomLink = UUID.randomUUID().toString()

        // Create a new Linkable instance and save it
        Linkable newLinkable = new Linkable([
                publicLink: randomLink,
                publicLinkExpiration: null,
                folder: null,
                document: null
        ]).save();

        return newLinkable
    }

    // Service method to delete a Linkable
    void deleteLinkable(Long linkableId) {
        // Check if the tag exists
        Linkable linkable = Linkable.get(linkableId)
        if (linkable == null) {
            throw new IllegalArgumentException("Linkable with id $linkableId does not exist")
        }

        // Delete the linkable
        linkable.delete()
    }

    // A private method to build LinkableData from Linkable
    private static buildLinkableData(Linkable linkable) {
        // Verify if the input linkable is not null
        if (linkable == null) {
            throw new IllegalArgumentException("Linkable is null");
        }

        // Build LinkableData and return it
        return new LinkableData(linkable);
    }
}
