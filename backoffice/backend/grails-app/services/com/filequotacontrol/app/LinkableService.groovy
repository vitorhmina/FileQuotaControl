package com.filequotacontrol.app

import groovy.util.logging.Slf4j
import groovy.time.TimeCategory
import grails.gorm.transactions.Transactional

@Slf4j("log")
@Transactional
class LinkableService {

    FolderService folderService;
    DocumentService documentService;
    LinkableService linkableService;

    LinkableData generateDocumentLink(Integer interval, Long documentId) {
        log.info("[generateDocumentLink] Service To Generate a Link for Document ID: ${documentId}")

        Document document = documentService.getDocumentById(documentId)
        if (document == null) {
            log.error("Document with ID $documentId not found")
            throw new RuntimeException("Document not found: $documentId")
        }

        Linkable newLinkable = linkableService.createLink(interval)

        newLinkable.document = document;

        // Save the newLinkable
        newLinkable.save();

        return buildLinkableData(newLinkable)
    }

    LinkableData generateFolderLink(Integer interval, Long folderId) {
        log.info("[generateFolderLink] Service To Generate a Link for Folder ID: ${folderId}")

        Folder folder = folderService.getFolderById(folderId)
        if (folder == null) {
            log.error("Folder with ID $folderId not found")
            throw new RuntimeException("Folder not found: $folderId")
        }

        Linkable newLinkable = linkableService.createLink(interval)

        newLinkable.folder = folder;

        // Save the newLinkable
        newLinkable.save();

        return buildLinkableData(newLinkable)
    }

    Linkable createLink(Integer interval) {
        log.info("[createTag] Service To Create Linkable")

        // Generate a random unique link using UUID
        String randomLink = UUID.randomUUID().toString()

        // Create a new Linkable instance
        Linkable newLinkable = new Linkable(
                publicLink: randomLink,
                publicLinkExpiration: null,
                folder: null,
                document: null
        );

        // Generate publicLink Limit
        use(TimeCategory) {
            log.info("Calculating expiration date using interval: $interval")
            log.info("Current date: ${new Date()}")
            log.info("Interval days: ${interval.day}")
            newLinkable.publicLinkExpiration = new Date() + interval.day
        }

        return newLinkable
    }

    // Service method to list Links for a specific folder
    List<LinkableData> listFolderLinks(Long folderId) {
        // Log a message indicating the service operation
        log.info("[listFolderLinks] Service To List Links for Folder ID: ${folderId}")

        // Retrieve the folder by ID
        Folder folder = folderService.getFolderById(folderId)

        // Retrieve a list of links for the specified folder from the database
        List<Linkable> links = Linkable.findAllByFolder(folder)

        // Sort the links list by id
        links.sort { it.id }

        // Build LinkableData for each Linkable and store them in a list
        List<LinkableData> linkableDataList = links.collect { buildLinkableData(it) }

        return linkableDataList
    }

    // Service method to list Links for a specific document
    List<LinkableData> listDocumentLinks(Long documentId) {
        // Log a message indicating the service operation
        log.info("[listDocumentLinks] Service To List Links for Document ID: ${documentId}")

        // Retrieve the document by ID
        Document document = documentService.getDocumentById(documentId)

        // Retrieve a list of links for the specified document from the database
        List<Linkable> links = Linkable.findAllByDocument(document)

        // Sort the links list by id
        links.sort { it.id }

        // Build LinkableData for each Linkable and store them in a list
        List<LinkableData> linkableDataList = links.collect { buildLinkableData(it) }

        return linkableDataList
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
