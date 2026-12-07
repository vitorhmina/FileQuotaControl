package com.filequotacontrol.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class ArchivedItemService {
    SecurityService securityService

    // Service method to list archived Folders with active Folder
    List<FolderData> listArchivedFoldersWithActiveFolder(Long companyId) {
        log.info("[listArchivedFoldersWithActiveFolder] Service To List ARCHIVED Folders with Active Parent for Company ID: ${companyId}")

        // Retrieve the company by ID
        Company company = Company.get(companyId)
        securityService.checkAccess(company)

        // Check if the company exists
        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        // Retrieve a list of ARCHIVED folders with an active parent folder for the specified company from the database
        List<Folder> archivedFoldersWithActiveParent = Folder.findAllByCompanyAndStatus(company, 'ARCHIVED')

        // Filter the list to include only folders with an active parent
        List<Folder> filteredFolders = archivedFoldersWithActiveParent.findAll { it.folder?.status == 'ACTIVE' }

        // Sort the list by id
        filteredFolders.sort { it.id }

        // Build FolderData for each deleted folder with an active parent folder and store them in a list
        List<FolderData> folderDataList = filteredFolders.collect { buildFolderData(it) }

        return folderDataList
    }

    // Service method to list archived Documents with active Folder
    List<DocumentData> listArchivedDocumentsWithActiveFolder(Long companyId) {
        log.info("[listArchivedDocumentsWithActiveFolder] Service To List ARCHIVED Documents with Active Folder for Company ID: ${companyId}")

        // Retrieve the company by ID
        Company company = Company.get(companyId)
        securityService.checkAccess(company)

        // Check if the company exists
        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        // Retrieve a list of ARCHIVED documents with an active folder for the specified company from the database
        List<Document> archivedDocumentsWithActiveFolder = Document.findAllByCompanyAndStatus(company, 'ARCHIVED')

        // Filter the list to include only documents with an active folder
        List<Document> filteredDocuments = archivedDocumentsWithActiveFolder.findAll { it.folder?.status == 'ACTIVE' }

        // Sort the list by id
        filteredDocuments.sort { it.id }

        // Build DocumentData for each deleted document with active folder and store them in a list
        List<DocumentData> documentDataList = filteredDocuments.collect { buildDocumentData(it) }

        return documentDataList
    }

    // Service method to list archived Folders by Parent Folder
    List<FolderData> listArchivedFoldersByFolder(Long folderId) {
        log.info("[listArchivedFoldersByFolder] Service To List ARCHIVED Folders for Folder ID: ${folderId}")

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)

        // Retrieve a list of ARCHIVED folders for the specified folder from the database
        List<Folder> archivedFolders = Folder.findAllByFolderAndStatus(folder, 'ARCHIVED')

        // Sort the list by id
        archivedFolders.sort { it.id }

        // Build FolderData for each archived folder and store them in a list
        List<FolderData> folderDataList = archivedFolders.collect { buildFolderData(it) }

        return folderDataList
    }

    // Service method to list archived Documents by Folder
    List<DocumentData> listArchivedDocumentsByFolder(Long folderId) {
        log.info("[listArchivedDocumentsByFolder] Service To List ARCHIVED Documents for Folder ID: ${folderId}")

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)

        // Retrieve a list of ARCHIVED documents for the specified folder from the database
        List<Document> archivedDocuments = Document.findAllByFolderAndStatus(folder, 'ARCHIVED')

        // Sort the list by id
        archivedDocuments.sort { it.id }

        // Build DocumentData for each archived document and store them in a list
        List<DocumentData> documentDataList = archivedDocuments.collect { buildDocumentData(it) }

        return documentDataList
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
