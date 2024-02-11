package com.filequotacontrol.app

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import groovy.util.logging.Slf4j
import grails.gorm.transactions.Transactional

@Slf4j("log")
@Transactional
class DocumentService {

    User loggedInUser = AuthenticationService.getLoggedInUser();

    DocumentData createDocument(DocumentData documentData, Long folderId, byte[] fileContent, String fileName) {
        log.info("[createDocument] Service To Create a Document for folder ID: ${folderId}")

        // Check if folderId is valid
        if (folderId == null || folderId < 1) {
            log.error("Invalid folder ID: $folderId")
            throw new RuntimeException("Invalid folder ID: $folderId")
        }

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId)

        if (folder == null) {
            log.error("Folder with ID $folderId not found")
            throw new RuntimeException("Folder not found: $folderId")
        }

        // Generate a random unique link using UUID
        String uuid = UUID.randomUUID().toString()

        // Determine file extension based on the document name
        log.info("fileName: ", fileName)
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
            // Define the base path (C:/filequotacontrol/server)
            Path basePath = Paths.get(FileLocationUtil.rootPath());

            // Recursively create the folder structure for the document
            createFolderStructure(basePath, document.getFolder());

            // Get the folder path for the document
            Path folderPath = getFolderPath(basePath, document.getFolder());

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

// Method to recursively create folder structure
    private void createFolderStructure(Path basePath, Folder folder) {
        if (folder != null) {
            createFolderStructure(basePath, folder.getFolder());
            Path folderPath = basePath.resolve(folder.getUuid());
            try {
                if (!Files.exists(folderPath)) {
                    Files.createDirectories(folderPath);
                }
            } catch (IOException e) {
                log.error("Error creating folder on the file system", e);
                // Handle the exception according to your application's requirements
                throw new RuntimeException("Error creating folder on the file system", e);
            }
        }
    }

// Method to get folder path recursively
    private Path getFolderPath(Path basePath, Folder folder) {
        if (folder != null) {
            Path parentPath = getFolderPath(basePath, folder.getFolder());
            return parentPath.resolve(folder.getUuid());
        } else {
            return basePath;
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
        if (document == null) {
            throw new IllegalArgumentException("Document with id $documentId does not exist")
        }

        // Check if the newFolder exists
        Folder newfolder = Folder.get(newFolderId)
        if (newfolder == null) {
            throw new IllegalArgumentException("Folder with id $newFolderId does not exist")
        }

        // Update the document
        document.folder = newfolder
        document.save(flush: true)

        // Return the updated DocumentData
        return buildDocumentData(document)
    }

    // Service method to delete a Document by updating its status
    void deleteDocument(Long documentId) {
        // Log a message indicating the service operation
        log.info("[deleteDocument] Service To Delete Document with ID: ${documentId}")

        // Retrieve the Document instance with the given ID from the database
        Document document = Document.get(documentId)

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
