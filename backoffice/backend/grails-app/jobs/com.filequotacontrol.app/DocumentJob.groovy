package com.filequotacontrol.app

import io.micronaut.scheduling.annotation.Scheduled

import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.Paths

import groovy.util.logging.Slf4j
import grails.gorm.transactions.Transactional

import java.time.LocalDate

@Slf4j("log")
@Transactional
class DocumentJob {

    @Scheduled(cron = "*/30 * * * * ?")
    void execute() {
        log.info("ChronJob to delete documents in recycling for more than 30 days")
        List<Document> documentsToDelete = findDocumentsToDelete()

        // Delete documents from the database and the server folder
        documentsToDelete.each { document ->
            deleteDocument(document)
            deleteDocumentFileFromServer(document)
        }
    }

    List<Document> findDocumentsToDelete() {
        log.info("[findDocumentsToDelete] Finding documents with deletion date older than 30 days")

        // Calculate the threshold date (30 days ago)
        LocalDate thresholdDate = LocalDate.now().minusDays(30)

        // Find documents with 'DELETED' status and deletion date older than 30 days
        List<Document> documentsToDelete = Document.findAllByStatusAndDeletionDateLessThan('DELETED', thresholdDate)

        log.info("[findDocumentsToDelete] Found ${documentsToDelete.size()} documents to delete")

        return documentsToDelete
    }

    // Service method to delete a Document by ID
    void deleteDocument(Document document) {
        // Log a message indicating the service operation
        log.info("[deleteDocument] Service To Delete Document with ID ${document.id}")

        // Delete the document
        document.delete()
    }

    // Method to delete a document file from the server folder
    private void deleteDocumentFileFromServer(Document document) {
        try {
            // Define the base path (C:/filequotacontrol/server)
            Path basePath = Paths.get(FileLocationUtil.rootPath());

            // Construct the document path
            Path documentPath = basePath.resolve(document.folder.getUuid()).resolve("${document.getUuid()}.${document.fileExtension}")

            // Delete the document file if it exists
            if (Files.exists(documentPath)) {
                Files.delete(documentPath)
            }
        } catch (Exception e) {
            log.error("Error deleting document file from the server", e)
        }
    }
}
