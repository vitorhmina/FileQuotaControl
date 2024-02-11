package com.filequotacontrol.app

import grails.gorm.transactions.Transactional
import groovy.util.logging.Slf4j
import io.micronaut.scheduling.annotation.Scheduled

import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.Paths
import java.time.LocalDate

@Slf4j("log")
@Transactional
class FolderJob {

    @Scheduled(cron = "*/30 * * * * ?")
    void execute() {
        log.info("ChronJob to delete folders in recycling for more than 30 days")
        List<Folder> foldersToDelete = findFoldersToDelete()

        // Delete folders from the database and the server folder
        foldersToDelete.each { folder ->
            deleteFolder(folder)
            deleteFolderFileFromServer(folder)
        }
    }

    List<Folder> findFoldersToDelete() {
        log.info("[findFoldersToDelete] Finding folders with deletion date older than 30 days")

        // Calculate the threshold date (30 days ago)
        LocalDate thresholdDate = LocalDate.now().minusDays(30)

        // Find folders with 'DELETED' status and deletion date older than 30 days
        List<Folder> foldersToDelete = Folder.findAllByStatusAndDeletionDateLessThan('DELETED', thresholdDate)

        log.info("[findFoldersToDelete] Found ${foldersToDelete.size()} folders to delete")

        return foldersToDelete
    }

    // Service method to delete a Folder by ID
    void deleteFolder(Folder folder) {
        // Log a message indicating the service operation
        log.info("[deleteFolder] Service To Delete Folder with ID ${folder.id}")

        // Delete the folder
        folder.delete()
    }

    // Method to delete a folder file from the server folder
    private void deleteFolderFileFromServer(Folder folder) {
        try {
            // Define the base path (C:/filequotacontrol/server)
            Path basePath = Paths.get(FileLocationUtil.rootPath());

            // Construct the document path
            Path folderPath = basePath.resolve("${folder.getUuid()}.${folder.fileExtension}")

            // Delete the folder file if it exists
            if (Files.exists(folderPath)) {
                Files.delete(folderPath)
            }
        } catch (Exception e) {
            log.error("Error deleting folder file from the server", e)
        }
    }
}
