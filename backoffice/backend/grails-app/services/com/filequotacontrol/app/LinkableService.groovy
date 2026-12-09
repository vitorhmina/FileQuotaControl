package com.filequotacontrol.app

import grails.io.IOUtils
import groovy.util.logging.Slf4j
import grails.gorm.transactions.Transactional
import groovy.time.TimeCategory
import org.apache.commons.io.FilenameUtils

import java.nio.file.FileVisitResult
import java.nio.file.FileVisitor
import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.Paths
import java.nio.file.SimpleFileVisitor
import java.nio.file.StandardCopyOption
import java.nio.file.attribute.BasicFileAttributes
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream

import java.nio.file.FileVisitOption
import java.util.EnumSet

@Slf4j("log")
@Transactional
class LinkableService {
    SecurityService securityService

    LinkableService linkableService;

    LinkableData generatePublicDocumentLink(Integer interval, Long documentId) {
        log.info("[generateDocumentLink] Service To Generate a Link for Document ID: ${documentId}")

        Document document = Document.get(documentId)
        securityService.checkAccess(document?.company)
        if (document == null) {
            log.error("Document with ID $documentId not found")
            throw new RuntimeException("Document not found: $documentId")
        }

        Linkable newLinkable = linkableService.createLink(interval)

        newLinkable.document = document;
        newLinkable.linkType = "public";

        // Save the newLinkable
        newLinkable.save();

        return buildLinkableData(newLinkable)
    }

    LinkableData generatePublicFolderLink(Integer interval, Long folderId) {
        log.info("[generateFolderLink] Service To Generate a Link for Folder ID: ${folderId}")

        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)
        if (folder == null) {
            log.error("Folder with ID $folderId not found")
            throw new RuntimeException("Folder not found: $folderId")
        }

        Linkable newLinkable = linkableService.createLink(interval)

        newLinkable.folder = folder;
        newLinkable.linkType = "public";

        // Save the newLinkable
        newLinkable.save();

        return buildLinkableData(newLinkable)
    }

    LinkableData generateCompanyDocumentLink(Integer interval, Long documentId, Long companyId) {
        log.info("[generateCompanyDocumentLink] Service To Generate a Link for Document ID: ${documentId} and Company ID: ${companyId}")

        Document document = Document.get(documentId)
        securityService.checkAccess(document?.company)
        if (document == null) {
            log.error("Document with ID $documentId not found")
            throw new RuntimeException("Document not found: $documentId")
        }

        // The company it's shared with can be any company, not just one of the user's
        Company company = Company.get(companyId)
        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        Linkable newLinkable = linkableService.createLink(interval)

        newLinkable.document = document;
        newLinkable.company = company;
        newLinkable.linkType = "shared with company ${company.title}";

        // Save the newLinkable
        newLinkable.save();

        return buildLinkableData(newLinkable)
    }

    LinkableData generateCompanyFolderLink(Integer interval, Long folderId, Long companyId) {
        log.info("[generateCompanyFolderLink] Service To Generate a Link for Folder ID: ${folderId} and Company ID: ${companyId}")

        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)
        if (folder == null) {
            log.error("Folder with ID $folderId not found")
            throw new RuntimeException("Folder not found: $folderId")
        }

        // The company it's shared with can be any company, not just one of the user's
        Company company = Company.get(companyId)
        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        Linkable newLinkable = linkableService.createLink(interval)

        newLinkable.folder = folder;
        newLinkable.company = company;
        newLinkable.linkType = "shared with company ${company.title}";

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
                linkType: null,
                folder: null,
                document: null,
                company: null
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

    // Service method to get Linkable by ID
    LinkableData getLinkableById(Long linkableId) {
        // Log a message indicating the service operation
        log.info("[getLinkableById] Service To Get Linkable with ID: ${linkableId}");

        // Check if the input 'linkableId' is null or less than 1 and throw an exception if it is
        if (linkableId == null || linkableId < 1) {
            throw new IllegalArgumentException("Invalid ID");
        }

        // Retrieve the Linkable instance with the given ID from the database
        Linkable linkable = Linkable.get(linkableId);
        securityService.checkAccess(linkable?.company)

        // Check if the retrieved Linkable instance is null and throw an exception if it is
        if (linkable == null) {
            throw new RuntimeException("Linkable not found");
        }

        // Return the linkable object
        return buildLinkableData(linkable);
    }

    // Service method to list Links for a specific folder
    List<LinkableData> listFolderLinks(Long folderId) {
        // Log a message indicating the service operation
        log.info("[listFolderLinks] Service To List Links for Folder ID: ${folderId}")

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)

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
        Document document = Document.get(documentId)
        securityService.checkAccess(document?.company)

        // Retrieve a list of links for the specified document from the database
        List<Linkable> links = Linkable.findAllByDocument(document)

        // Sort the links list by id
        links.sort { it.id }

        // Build LinkableData for each Linkable and store them in a list
        List<LinkableData> linkableDataList = links.collect { buildLinkableData(it) }

        return linkableDataList
    }

    // Service method to delete a Linkable by ID
    void deleteLinkableById(Long linkableId) {
        // Log a message indicating the service operation
        log.info("[deleteLinkableById] Service To Delete Linkable with ID: ${linkableId}")

        // Check if the linkable with the specified ID exists
        Linkable linkable = Linkable.get(linkableId)
        securityService.checkAccess(linkable?.company)
        if (linkable == null) {
            log.error("Linkable with ID $linkableId not found")
            throw new IllegalArgumentException("Linkable not found for ID: $linkableId")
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

    // Public links work for anyone with the link, until they expire
    DownloadFile downloadPublicLinkable(String publicLink) {
        log.info("[downloadPublicLinkable] Service To Download Public Linkable with Public Link: $publicLink")

        Linkable linkable = findValidLink(publicLink)
        if (linkable.linkType != 'public') {
            // A company link needs a login, so it can't be used here
            throw new NotFoundException("Link not found")
        }
        return download(linkable)
    }

    // Company links work for members of the company the item was shared with. Before, this only
    // checked that the user was in the company in the URL, so any user could put their own
    // company there and download any link.
    DownloadFile downloadCompanyLinkable(String publicLink, Long companyId) {
        log.info("[downloadCompanyLinkable] Service To Download Company Linkable with Public Link: $publicLink and companyId: $companyId")

        Linkable linkable = findValidLink(publicLink)
        if (linkable.company == null || linkable.company.id != companyId) {
            throw new NotFoundException("Link not found")
        }
        securityService.checkAccess(linkable.company)
        return download(linkable)
    }

    // The expiry date was saved but never checked, so links worked forever
    private Linkable findValidLink(String publicLink) {
        Linkable linkable = Linkable.findByPublicLink(publicLink)
        if (linkable == null || linkable.publicLinkExpiration < new Date()) {
            throw new NotFoundException("Link not found or expired")
        }
        return linkable
    }

    private DownloadFile download(Linkable linkable) {
        if (linkable.document != null && linkable.document.status == 'ACTIVE') {
            return downloadDocumentFile(linkable.document)
        }
        if (linkable.folder != null && linkable.folder.status == 'ACTIVE') {
            return downloadFolder(linkable.folder)
        }
        // The item was deleted or archived after the link was made
        throw new NotFoundException("Link not found")
    }

    // The file is sent straight from storage. It used to be copied into the server's own
    // Downloads folder first, which doesn't exist inside the container.
    DownloadFile downloadDocumentFile(Document document) {
        log.info("[downloadDocumentFile] Service To Download Document File: ${document.name}")

        Path file = FileLocationUtil.documentPath(document)
        if (file == null) {
            throw new NotFoundException("The file for this document is missing")
        }
        return new DownloadFile(FileLocationUtil.downloadName(document, file), file.toFile(), false)
    }

    // Zips the folder's active documents and subfolders, keeping their names and structure.
    // This goes through the database rather than the directory, so files in the recycle bin or
    // the archive aren't included.
    DownloadFile downloadFolder(Folder folder) {
        log.info("[downloadFolder] Service To Download Folder: ${folder.name}")

        Path zipPath = Files.createTempFile("folder", ".zip")
        new ZipOutputStream(Files.newOutputStream(zipPath)).withCloseable { zip ->
            addToZip(zip, folder, "")
        }
        return new DownloadFile(folder.name + ".zip", zipPath.toFile(), true)
    }

    private void addToZip(ZipOutputStream zip, Folder folder, String prefix) {
        // A zip can't have two entries with the same name, and names aren't unique in a folder
        Set<String> used = []
        Closure<String> unique = { String name ->
            String candidate = name
            int n = 2
            while (!used.add(candidate)) {
                candidate = "${FilenameUtils.getBaseName(name)} ($n)${name.contains('.') ? '.' + FilenameUtils.getExtension(name) : ''}"
                n++
            }
            return candidate
        }

        Document.findAllByFolderAndStatus(folder, 'ACTIVE').each { document ->
            Path file = FileLocationUtil.documentPath(document)
            if (file == null) {
                log.warn("[addToZip] File missing for document ${document.id}")
                return
            }
            zip.putNextEntry(new ZipEntry(prefix + unique(FileLocationUtil.downloadName(document, file))))
            Files.copy(file, zip)
            zip.closeEntry()
        }
        Folder.findAllByFolderAndStatus(folder, 'ACTIVE').each { subfolder ->
            String path = prefix + unique(subfolder.name) + "/"
            zip.putNextEntry(new ZipEntry(path))
            zip.closeEntry()
            addToZip(zip, subfolder, path)
        }
    }
}
