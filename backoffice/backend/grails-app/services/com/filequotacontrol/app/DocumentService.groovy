package com.filequotacontrol.app

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import groovy.util.logging.Slf4j
import grails.gorm.transactions.Transactional

@Slf4j("log")
@Transactional
class DocumentService {
    SecurityService securityService
    FolderService folderService

    DocumentData createDocument(DocumentData documentData, Long folderId, byte[] fileContent, String fileName) {
        log.info("[createDocument] Service To Create a Document for folder ID: ${folderId}")

        User loggedInUser = securityService.currentUser()

        // Check if folderId is valid
        if (folderId == null || folderId < 1) {
            log.error("Invalid folder ID: $folderId")
            throw new RuntimeException("Invalid folder ID: $folderId")
        }

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)

        if (folder == null) {
            log.error("Folder with ID $folderId not found")
            throw new RuntimeException("Folder not found: $folderId")
        }

        // The quota used to be checked only by the upload page, so calling the API directly
        // could go over it
        Company company = folder.company
        if (folderService.usedBytes(company) + fileContent.length > company.quota * FolderService.GB) {
            throw new QuotaExceededException("This file would take the company over its ${company.quota} GB quota")
        }

        // Generate a random unique link using UUID
        String uuid = UUID.randomUUID().toString()

        // Determine file extension based on the document name
        String fileExtension = fileName.substring(fileName.lastIndexOf('.') + 1)

        // Create a new Document instance and save it
        Document newDocument = new Document([
                uuid: uuid,
                name: documentData.name,
                description: documentData.description,
                creationDate: new Date(),
                status: 'ACTIVE',
                user: loggedInUser,
                company: folder.company,
                folder: folder,
                fileContent: fileContent,
                fileExtension: fileExtension
        ]).save()

        // Create corresponding document file on the local file system
        createDocumentFileOnFileSystem(newDocument, fileContent, fileExtension)

        return buildDocumentData(newDocument)
    }

// Method to create document file on the local file system
    private void createDocumentFileOnFileSystem(Document document, byte[] fileContent, String fileExtension) {
        try {
            Path folderPath = FileLocationUtil.folderPath(document.folder)
            Files.createDirectories(folderPath)

            // Create the document file path
            Path documentPath = folderPath.resolve(document.getUuid() + "." + fileExtension);

            // Create the document file
            Files.write(documentPath, fileContent);

        } catch (Exception e) {
            log.error("Error creating document file on the file system", e);
            // Handle the exception according to your application's requirements
            throw new RuntimeException("Error creating document file on the file system", e);
        }
    }

    // Service method to get Document by ID
    DocumentData getDocumentById(Long documentId) {
        // Log a message indicating the service operation
        log.info("[getDocumentById] Service To Get Document with ID: ${documentId}");


        // Check if the input 'id' is null or less than 1 and throw an exception if it is
        if (documentId == null || documentId < 1) {
            throw new IllegalArgumentException("Invalid ID");
        }

        // Retrieve the Document instance with the given ID from the database
        Document document = Document.get(documentId);
        securityService.checkAccess(document?.company)

        // Check if the retrieved Document instance is null and throw an exception if it is
        if (document == null) {
            throw new RuntimeException("Document not found");
        }

        // Return the document object
        return buildDocumentData(document);
    }

    // Service method to list ACTIVE documents in the root folder of a company
    List<DocumentData> listDocumentsInRootFolder(Long companyId) {
        // Log a message indicating the service operation
        log.info("[listDocumentsInRootFolder] Service To List ACTIVE Documents in the Root Folder of Company ID: ${companyId}")

        // Retrieve the company by ID
        Company company = Company.get(companyId)
        securityService.checkAccess(company)

        // Check if the company exists
        if (company == null) {
            throw new IllegalArgumentException("Company with id $companyId does not exist")
        }

        // Retrieve the root folder for the specified company from the database
        Folder rootFolder = Folder.findByCompanyAndFolderIsNullAndStatus(company, 'ACTIVE')

        // Check if the root folder exists
        if (rootFolder == null) {
            throw new RuntimeException("Root folder not found for company: $companyId")
        }

        // Retrieve a list of ACTIVE documents in the root folder from the database
        List<Document> documents = Document.findAllByFolderAndStatus(rootFolder, 'ACTIVE')

        // Sort the documents list by id
        documents.sort { it.id }

        // Build DocumentData for each document and store them in a list
        List<DocumentData> documentDataList = documents.collect { buildDocumentData(it) }

        return documentDataList
    }

    List<DocumentData> listDocumentsByFolder(Long folderId) {
        // Log a message indicating the service operation
        log.info("[listDocumentsByFolder] Service To List ACTIVE Documents for Folder ID: ${folderId}")

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)

        // Retrieve a list of ACTIVE documents for the specified folder from the database
        List<Document> documents = Document.findAllByFolderAndStatus(folder, 'ACTIVE')

        // Sort the documents list by id
        documents.sort { it.id }

        // Build DocumentData for each document and store them in a list
        List<DocumentData> documentDataList = documents.collect { buildDocumentData(it) }

        return documentDataList
    }

    List<DocumentData> listDeletedDocumentsByFolder(Long folderId) {
        // Log a message indicating the service operation
        log.info("[listDeletedDocumentsByFolder] Service To List DELETED Documents for Folder ID: ${folderId}")

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)

        // Retrieve a list of ACTIVE documents for the specified folder from the database
        List<Document> documents = Document.findAllByFolderAndStatus(folder, 'DELETED')

        // Sort the documents list by id
        documents.sort { it.id }

        // Build DocumentData for each document and store them in a list
        List<DocumentData> documentDataList = documents.collect { buildDocumentData(it) }

        return documentDataList
    }

    // Service method to update a Document's attributes
    DocumentData updateDocument(Long documentId, DocumentData documentData) {
        log.info("[updateDocument] Service To Update Document with ID: ${documentId}")

        // Check if the document exists
        Document document = Document.get(documentId)
        securityService.checkAccess(document?.company)
        if (document == null) {
            throw new IllegalArgumentException("Document with id $documentId does not exist")
        }

        // Update the document
        document.name = documentData.name
        document.description = documentData.description
        document.save(flush: true)

        // Return the updated DocumentData
        return buildDocumentData(document)
    }

    // Service method to move a Document to a new parent Folder
    DocumentData moveDocument(Long documentId, Long newFolderId) {
        log.info("[moveDocument] Service To Move Document with ID: ${documentId} to New Parent Folder ID: ${newFolderId}")

        // Check if the document exists
        Document document = Document.get(documentId)
        securityService.checkAccess(document?.company)
        if (document == null) {
            throw new IllegalArgumentException("Document with id $documentId does not exist")
        }

        // Check if the newFolder exists
        Folder newfolder = Folder.get(newFolderId)
        securityService.checkAccess(newfolder?.company)
        if (newfolder == null) {
            throw new IllegalArgumentException("Folder with id $newFolderId does not exist")
        }

        if (newfolder.company.id != document.company.id) {
            throw new IllegalArgumentException("A document can only be moved within its company")
        }

        // The file has to move as well, since downloads look for it in the folder's directory.
        // Before, only the database changed and the document couldn't be downloaded afterwards.
        Path oldPath = FileLocationUtil.documentPath(document)
        document.folder = newfolder
        document.save(flush: true)
        if (oldPath != null) {
            Path newDir = FileLocationUtil.folderPath(newfolder)
            Files.createDirectories(newDir)
            Files.move(oldPath, newDir.resolve(oldPath.fileName))
        }

        // Return the updated DocumentData
        return buildDocumentData(document)
    }

    // Service method to delete a Document by updating its status
    void deleteDocument(Long documentId) {
        // Log a message indicating the service operation
        log.info("[deleteDocument] Service To Delete Document with ID: ${documentId}")

        // Retrieve the Document instance with the given ID from the database
        Document document = Document.get(documentId)
        securityService.checkAccess(document?.company)

        // Check if the retrieved Document instance is null and throw an exception if it is
        if (document == null) {
            throw new RuntimeException("Document not found");
        }

        // Update the status of the document to "DELETED"
        document.status = 'DELETED'
        document.deletionDate = new Date()
        document.save()
    }

    // Service method to archive a Document by updating its status
    void archiveDocument(Long documentId) {
        // Log a message indicating the service operation
        log.info("[archiveDocument] Service To Archive Document with ID: " + documentId);

        // Retrieve the Document instance with the given ID from the database
        Document document = Document.get(documentId);
        securityService.checkAccess(document?.company)

        // Check if the retrieved Document instance is null and throw an exception if it is
        if (document == null) {
            throw new RuntimeException("Document not found");
        }

        // Update the status of the document to "ARCHIVED"
        document.setStatus('ARCHIVED');
        document.save();
    }

    // A private method to build DocumentData from Document
    private static buildDocumentData(Document document) {
        // Verify if the input document is not null
        if (document == null) {
            throw new IllegalArgumentException("Document is null");
        }

        // Build DocumentData and return it
        return new DocumentData(document);
    }
}
