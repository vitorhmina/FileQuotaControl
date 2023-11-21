package com.filequotacontrol.app

class DocumentService {

    FolderService  folderService;

    User loggedInUser = AuthenticationService.getLoggedInUser();

    // Service method to create a Document
    DocumentData createDocument(DocumentData documentData, Long folderId) {
        log.info("[createDocument] Service To Create a Document for folder ID: ${folderId}")

        Folder folder = folderService.getFolderById(folderId)

        if (folder == null) {
            log.error("Folder with ID $folderId not found")
            throw new RuntimeException("Folder not found: $folderId")
        }

        // Create a new Document instance and save it
        Document newDocument = new Document([
                title: documentData.title,
                description: documentData.description,
                creationDate: new Date(),
                status: 'ACTIVE',
                user: loggedInUser,
                company: folder.company,
                folder: folder
        ]).save();

        return buildDocumentData(newDocument)
    }

    // Service method to get Document by ID
    Document getDocumentById(Long id) {
        // Log a message indicating the service operation
        log.info("[getDocumentById] Service To Get Document By ID");


        // Check if the input 'id' is null or less than 1 and throw an exception if it is
        if (id == null || id < 1) {
            throw new IllegalArgumentException("Invalid ID");
        }

        // Retrieve the Document instance with the given ID from the database
        Document document = Document.get(id);

        // Check if the retrieved Document instance is null and throw an exception if it is
        if (document == null) {
            throw new RuntimeException("Document not found");
        }

        // Return the document object
        return document;
    }

    List<DocumentData> listDocumentsByFolder(Long folderId) {
        // Log a message indicating the service operation
        log.info("[listDocumentsByFolder] Service To List Documents for Folder ID: ${folderId}")

        // Retrieve the folder by ID
        Folder folder = folderService.getFolderById(folderId)

        // Retrieve a list of documents for the specified folder from the database
        List<Document> documents = Document.findAllByFolder(folder)

        // Sort the folders list by id
        documents.sort { it.id }

        // Build DocumentData for each Folder and store them in a list
        List<DocumentData> documentDataList = documents.collect { buildDocumentData(it) }

        return documentDataList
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
