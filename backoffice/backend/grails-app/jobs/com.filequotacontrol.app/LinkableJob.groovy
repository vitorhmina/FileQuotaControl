package com.filequotacontrol.app

import io.micronaut.scheduling.annotation.Scheduled
import grails.gorm.transactions.Transactional
import groovy.util.logging.Slf4j

import java.time.LocalDateTime
import java.util.List

@Slf4j("log")
@Transactional
class LinkableCleanupJob extends LinkableService {

    @Scheduled(cron = "*/30 * * * * ?")
    void execute() {
        log.info("[execute] Cleaning up expired Linkable objects")

        List<Linkable> linkablesToDelete = findExpiredLinkables()

        linkablesToDelete.each { linkable ->
            deleteLinkable(linkable)
        }

        log.info("[execute] Cleanup complete. Deleted ${linkablesToDelete.size()} expired Linkable objects")
    }

    List<Linkable> findExpiredLinkables() {
        log.info("[findExpiredLinkables] Finding Linkable objects past expiration date")

        LocalDateTime now = LocalDateTime.now()

        // Find Linkable objects where publicLinkExpiration is before the current date and time
        List<Linkable> expiredLinkables = Linkable.findAllByPublicLinkExpirationLessThan(now)

        log.info("[findExpiredLinkables] Found ${expiredLinkables.size()} Linkable objects to delete")

        return expiredLinkables
    }

    // Service method to delete a Linkable
    void deleteLinkable(Linkable linkable) {
        // Log a message indicating the service operation
        log.info("[deleteLinkable] Service To Delete Linkable with ID: ${linkable.id}")

        // Delete the linkable
        linkable.delete()
    }
}
