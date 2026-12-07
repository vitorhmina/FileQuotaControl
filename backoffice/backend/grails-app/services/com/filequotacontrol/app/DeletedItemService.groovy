package com.filequotacontrol.app

import groovy.util.logging.Slf4j
import grails.gorm.transactions.Transactional

@Slf4j("log")
@Transactional
class DeletedItemService {
    SecurityService securityService

    List<FolderData> listDeletedFoldersWithActiveFolder(Long companyId) {
        log.info("[listDeletedFoldersWithActiveFolder] Service To List DELETED Folders with Active Parent for Company ID: ${companyId}")

        // Retrieve the company by ID
        Company company = Company.get(companyId)
        securityService.checkAccess(company)

        // Check if the company exists
        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        // Retrieve a list of DELETED folders with an active parent folder for the specified company from the database
        List<Folder> deletedFoldersWithActiveParent = Folder.findAllByCompanyAndStatus(company, 'DELETED')

        // Filter the list to include only folders with an active parent
        List<Folder> filteredFolders = deletedFoldersWithActiveParent.findAll { it.folder?.status == 'ACTIVE' }

        // Sort the list by id
        filteredFolders.sort { it.id }

        // Build FolderData for each deleted folder with an active parent folder and store them in a list
        List<FolderData> folderDataList = filteredFolders.collect { buildFolderData(it) }

        return folderDataList
    }

    // Service method to list deleted Documents with active Folder
    List<DocumentData> listDeletedDocumentsWithActiveFolder(Long companyId) {
        log.info("[listDeletedDocumentsWithActiveFolder] Service To List DELETED Documents with Active Folder for Company ID: ${companyId}")

        // Retrieve the company by ID
        Company company = Company.get(companyId)
        securityService.checkAccess(company)

        // Check if the company exists
        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        // Retrieve a list of DELETED documents with an active folder for the specified company from the database
        List<Document> deletedDocumentsWithActiveFolder = Document.findAllByCompanyAndStatus(company, 'DELETED')

        // Filter the list to include only documents with an active folder
        List<Document> filteredDocuments = deletedDocumentsWithActiveFolder.findAll { it.folder?.status == 'ACTIVE' }

        // Sort the list by id
        filteredDocuments.sort { it.id }

        // Build DocumentData for each deleted document with active folder and store them in a list
        List<DocumentData> documentDataList = filteredDocuments.collect { buildDocumentData(it) }

        return documentDataList
    }


    // Service method to list deleted Folders by Parent Folder
    List<FolderData> listDeletedFoldersByFolder(Long folderId) {
        log.info("[listDeletedFoldersByFolder] Service To List DELETED Folders for Folder ID: ${folderId}")

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)

        // Retrieve a list of DELETED folders for the specified folder from the database
        List<Folder> deletedFolders = Folder.findAllByFolderAndStatus(folder, 'DELETED')

        // Sort the deleted folders list by id
        deletedFolders.sort { it.id }

        // Build FolderData for each deleted folder and store them in a list
        List<FolderData> folderDataList = deletedFolders.collect { buildFolderData(it) }

        return folderDataList
    }

    // Service method to list deleted Documents by Folder
    List<DocumentData> listDeletedDocumentsByFolder(Long folderId) {
        log.info("[listDeletedDocumentsByFolder] Service To List DELETED Documents for Folder ID: ${folderId}")

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)

        // Retrieve a list of DELETED documents for the specified folder from the database
        List<Document> deletedDocuments = Document.findAllByFolderAndStatus(folder, 'DELETED')

        // Sort the deleted documents list by id
        deletedDocuments.sort { it.id }

        // Build DocumentData for each deleted document and store them in a list
        List<DocumentData> documentDataList = deletedDocuments.collect { buildDocumentData(it) }

        return documentDataList
    }

    // Service method to restore a deleted Folder to an active state and recursively restore nested folders and documents
    void restoreFolderToActive(Long folderId) {
        log.info("[restoreFolderToActive] Service To Restore Folder to Active: " + folderId);

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId);
        securityService.checkAccess(folder?.company)

        // Check if the folder exists
        if (folder == null) {
            log.error("Folder with ID " + folderId + " not found");
            throw new RuntimeException("Folder not found: " + folderId);
        }

        // Update the folder status to ACTIVE
        folder.setStatus("ACTIVE");
        folder.save(flush: true);

        // Restore folders inside the folder
        List<Folder> foldersInFolder = Folder.findAllByFolder(folder);
        foldersInFolder.each { subFolder ->
            // Recursively restore subfolders
            restoreFolderToActive(subFolder.getId());
        }

        // Restore documents inside the folder
        List<Document> documentsInFolder = Document.findAllByFolder(folder);
        documentsInFolder.each { document ->
            restoreDocumentToActive(document.getId());
        }
    }

    // Service method to restore a deleted Document to an active state
    void restoreDocumentToActive(Long documentId) {
        log.info("[restoreDocumentToActive] Service To Restore Document to Active: ${documentId}")

        // Retrieve the document by ID
        Document document = Document.get(documentId)
        securityService.checkAccess(document?.company)

        // Check if the document exists
        if (document == null) {
            log.error("Document with ID $documentId not found")
            throw new RuntimeException("Document not found: $documentId")
        }

        // Update the document status to ACTIVE
        document.status = 'ACTIVE'
        document.save(flush: true)

        log.info("Document with ID $documentId restored to ACTIVE state")
    }

    // A private method to build FolderData from Folder
    private static buildFolderData(Folder folder) {
        // Verify if the input folder is not null
        if (folder == null) {
            throw new IllegalArgumentException("Folder is null")
        }

        // Build FolderData and return it
        return new FolderData(folder)
    }

    // A private method to build DocumentData from Document
    private static buildDocumentData(Document document) {
        // Verify if the input document is not null
        if (document == null) {
            throw new IllegalArgumentException("Document is null")
        }

        // Build DocumentData and return it
        return new DocumentData(document)
    }
}
