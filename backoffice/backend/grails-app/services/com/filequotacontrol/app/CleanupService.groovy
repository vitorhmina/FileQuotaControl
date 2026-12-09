package com.filequotacontrol.app

import grails.gorm.transactions.Transactional
import groovy.time.TimeCategory
import groovy.util.logging.Slf4j
import org.springframework.scheduling.annotation.Scheduled

// Removes expired links, and items that have been in the recycle bin for over 30 days, along
// with their files. This replaces three Quartz jobs that were never actually scheduled, and
// looked for files in the wrong place.
@Slf4j("log")
@Transactional
class CleanupService {
    static final int DAYS_IN_RECYCLE_BIN = 30

    // Grails only creates a service when something uses it, and nothing injects this one, so
    // without this it's never created and the task never gets scheduled
    static lazyInit = false

    // Every night at 3am
    @Scheduled(cron = "0 0 3 * * *")
    void cleanUp() {
        Date cutoff
        use(TimeCategory) {
            cutoff = new Date() - DAYS_IN_RECYCLE_BIN.days
        }

        int links = 0
        Linkable.findAllByPublicLinkExpirationLessThan(new Date()).each {
            it.delete(flush: true)
            links++
        }

        // A deleted folder's contents were deleted with it, so deleting the folder takes care of
        // them. Anything already removed that way is skipped.
        int folders = 0
        Folder.findAllByStatusAndDeletionDateLessThan('DELETED', cutoff).each { folder ->
            if (Folder.exists(folder.id)) {
                deleteFolder(folder)
                folders++
            }
        }
        int documents = 0
        Document.findAllByStatusAndDeletionDateLessThan('DELETED', cutoff).each { document ->
            if (Document.exists(document.id)) {
                deleteDocument(document)
                documents++
            }
        }

        log.info("[cleanUp] Removed $links expired links, $folders folders and $documents documents")
    }

    private void deleteDocument(Document document) {
        File file = FileLocationUtil.documentPath(document)?.toFile()
        // Rows that point at the document have to go first because of the foreign keys
        Linkable.findAllByDocument(document)*.delete()
        TagAssociation.findAllByDocument(document)*.delete()
        document.delete(flush: true)
        file?.delete()
    }

    private void deleteFolder(Folder folder) {
        File dir = FileLocationUtil.folderPath(folder).toFile()
        Document.findAllByFolder(folder).each { deleteDocument(it) }
        Folder.findAllByFolder(folder).each { deleteFolder(it) }
        Linkable.findAllByFolder(folder)*.delete()
        TagAssociation.findAllByFolder(folder)*.delete()
        folder.delete(flush: true)
        dir.deleteDir()
    }
}
