package com.filequotacontrol.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class FolderService {

    CompanyService companyService;

    User loggedInUser = AuthenticationService.getLoggedInUser();

    // Service method to create a Folder
    FolderData createFolder(FolderData folderData, Long companyId) {
        log.info("[createFolder] Service To Create a Folder for Company ID: ${companyId}")

        Company company = companyService.getCompanyById(companyId)

        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        // Create a new Folder instance and save it
        Folder newFolder = new Folder([
                name: folderData.name,
                creationDate: new Date(),
                status: 'ACTIVE',
                user: loggedInUser,
                company: company
        ]).save();

        return buildFolderData(newFolder)
    }

    // Service method to get Folder by ID
    Folder getFolderById(Long id) {
        // Log a message indicating the service operation
        log.info("[getFolderById] Service To Get Folder By ID");


        // Check if the input 'id' is null or less than 1 and throw an exception if it is
        if (id == null || id < 1) {
            throw new IllegalArgumentException("Invalid ID");
        }

        // Retrieve the Folder instance with the given ID from the database
        Folder folder = Folder.get(id);

        // Check if the retrieved Folder instance is null and throw an exception if it is
        if (folder == null) {
            throw new RuntimeException("Folder not found");
        }

        // Return the folder object
        return folder;
    }

    List<FolderData> listFoldersByCompany(Long companyId) {
        // Log a message indicating the service operation
        log.info("[listFoldersByCompany] Service To List Folders for Company ID: ${companyId}")

        // Retrieve the company by ID
        Company company = companyService.getCompanyById(companyId)

        // Retrieve a list of folders for the specified company from the database
        List<Folder> folders = Folder.findAllByCompany(company)

        // Sort the folders list by id
        folders.sort { it.id }

        // Build FolderData for each Folder and store them in a list
        List<FolderData> folderDataList = folders.collect { buildFolderData(it) }

        return folderDataList
    }

    // Service method to update a Folder
    FolderData updateFolder(Long folderId, String name) {
        // Check if the folder exists
        Folder folder = Folder.get(folderId)
        if (folder == null) {
            throw new IllegalArgumentException("Folder with id $folderId does not exist")
        }

        // Update the folder
        folder.name = name
        folder.save(flush: true)

        // Return the updated FolderData
        return buildFolderData(folder)
    }

    // Service method to delete a Folder
    void deleteFolder(Long folderId) {
        // Check if the folder exists
        Folder folder = Tag.get(folderId)
        if (folder == null) {
            throw new IllegalArgumentException("Tag with id $folderId does not exist")
        }

        // Delete the folder
        folder.delete()
        // Retrieve the list of documents contained in the folder
        List<Document> documents = Document.findAllByFolder(folder)

        // Update the status of each document to "DELETED"
        documents.each { document ->
            document.status = 'DELETED'
            document.deletedDate = new Date()
            document.save()
        }

        // Retrieve the list of subfolders contained in the folder
        List<Folder> subfolders = Folder.findAllByFolder(folder)

        // Recursively delete each subfolder
        subfolders.each { subfolder ->
            deleteFolder(subfolder.id)
        }

        // Update the status of the folder to "DELETED"
        folder.status = 'DELETED'
        folder.deletedDate = new Date()
        folder.save()
    }

    // Service method to archive a Folder by updating its status and recursively archive nested folders and documents
    void archiveFolder(Long folderId) {
        // Log a message indicating the service operation
        log.info("[archiveFolder] Service To Archive Folder with ID: " + folderId);

        // Retrieve the Folder instance with the given ID from the database
        Folder folder = Folder.get(folderId);

        // Check if the retrieved Folder instance is null and throw an exception if it is
        if (folder == null) {
            throw new RuntimeException("Folder not found");
        }

        // Retrieve the list of documents contained in the folder
        List<Document> documents = Document.findAllByFolder(folder);

        // Update the status of each document to "ARCHIVED"
        documents.each { document ->
            document.setStatus('ARCHIVED');
            document.save();
        }

        // Retrieve the list of subfolders contained in the folder
        List<Folder> subfolders = Folder.findAllByFolder(folder);

        // Recursively archive each subfolder
        subfolders.each { subfolder ->
            archiveFolder(subfolder.getId());
        }

        // Update the status of the folder to "ARCHIVED"
        folder.setStatus('ARCHIVED');
        folder.save();
    }

    // A private method to build FolderData from Folder
    private static buildFolderData(Folder folder) {
        // Verify if the input folder is not null
        if (folder == null) {
            throw new IllegalArgumentException("Folder is null");
        }

        // Build FolderData and return it
        return new FolderData(folder);
    }
}