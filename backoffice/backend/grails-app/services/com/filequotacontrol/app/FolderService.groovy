package com.filequotacontrol.app

import java.nio.file.FileVisitOption
import java.nio.file.FileVisitResult
import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.Paths
import java.nio.file.attribute.BasicFileAttributes

import groovy.util.logging.Slf4j
import grails.gorm.transactions.Transactional

@Slf4j("log")
@Transactional
class FolderService {
    SecurityService securityService

// Service method to create a Folder
    FolderData createFolder(FolderData folderData, Long companyId, Long folderId) {
        log.info("[createFolder] Service To Create a Folder for Company ID: ${companyId} in Folder ID: ${folderId}")

        User loggedInUser = securityService.currentUser()

        // Retrieve the company by ID
        Company company = Company.get(companyId)
        securityService.checkAccess(company)

        // Check if the company exists
        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        Folder folder = null
        if (folderId) {
            folder = Folder.get(folderId)
        }

        // Generate a random unique link using UUID
        String uuid = UUID.randomUUID().toString()

        // Create a new Folder instance and save it
        Folder newFolder = new Folder([
                uuid: uuid,
                name: folderData.name,
                creationDate: new Date(),
                status: 'ACTIVE',
                user: loggedInUser,
                company: company,
                folder: folder,
        ]).save()


            // Create corresponding folder on the local file system
            createFolderOnFileSystem(newFolder)

        // Return the folder object
        return buildFolderData(newFolder)
    }

// Method to create folder on the local file system
    private void createFolderOnFileSystem(Folder folder) {
        try {
            // Get the base path
            Path basePath = Paths.get(FileLocationUtil.rootPath());

            // Create the full path for the folder
            Path folderPath = getFolderPath(folder, basePath);

            // Create the folder if it doesn't exist
            if (!Files.exists(folderPath)) {
                Files.createDirectories(folderPath);
            }
        } catch (Exception e) {
            log.error("Error creating folder on the file system", e);
            // Handle the exception according to your application's requirements
        }
    }

// Recursive method to get the full path for the folder
    private Path getFolderPath(Folder folder, Path basePath) {
        // Get the parent folder's path
        String parentFolderUuid = folder.getFolder() != null ? folder.getFolder().getUuid() : "";
        Path parentFolderPath = basePath.resolve(parentFolderUuid);

        // Use recursion to get the full path for the parent folder if it exists
        if (parentFolderUuid != null && !parentFolderUuid.isEmpty()) {
            parentFolderPath = getFolderPath(folder.getFolder(), basePath);
        }

        // Append the current folder's UUID to the parent folder's path
        return parentFolderPath.resolve(folder.getUuid());
    }


    // Service method to get Folder by ID
    FolderData getFolderById(Long folderId) {
        // Log a message indicating the service operation
        log.info("[getFolderById] Service To Get Folder with ID: ${folderId}");

        // Check if the input 'folderId' is null or less than 1 and throw an exception if it is
        if (folderId == null || folderId < 1) {
            throw new IllegalArgumentException("Invalid ID");
        }

        // Retrieve the Folder instance with the given ID from the database
        Folder folder = Folder.get(folderId);
        securityService.checkAccess(folder?.company)

        // Check if the retrieved Folder instance is null and throw an exception if it is
        if (folder == null) {
            throw new RuntimeException("Folder not found");
        }

        // Return the folder object
        return buildFolderData(folder);
    }

    // Service method to get the root folder by companyId
    FolderData getRootFolderByCompany(Long companyId) {
        log.info("[getRootFolderByCompany] Service To Get Root Folder for Company ID: ${companyId}")

        // Retrieve the company by ID
        Company company = Company.get(companyId)
        securityService.checkAccess(company)

        // Check if the company exists
        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        // Retrieve the root folder for the specified company from the database
        Folder rootFolder = Folder.findByCompanyAndFolderIsNullAndStatus(company, 'ACTIVE')

        // Check if the root folder exists
        if (rootFolder == null) {
            log.error("Root folder not found for Company ID $companyId")
            throw new RuntimeException("Root folder not found for Company ID: $companyId")
        }

        // Build and return FolderData for the root folder
        return buildFolderData(rootFolder)
    }

    // Service method to list active Folders by Company
    List<FolderData> listFoldersByCompany(Long companyId) {
        // Log a message indicating the service operation
        log.info("[listFoldersByCompany] Service To List ACTIVE Folders for Company ID: ${companyId}")

        // Retrieve the company by ID
        Company company = Company.get(companyId)
        securityService.checkAccess(company)

        // Retrieve a list of active folders for the specified company from the database
        List<Folder> activeFolders = Folder.findAllByCompanyAndStatus(company, 'ACTIVE')

        // Sort the folders list by id
        activeFolders.sort { it.id }

        // Build FolderData for each Folder and store them in a list
        List<FolderData> folderDataList = activeFolders.collect { buildFolderData(it) }

        return folderDataList
    }

    // Service method to list folders inside a folder
    List<FolderData> listFoldersInsideFolder(Long folderId) {
        log.info("[listFoldersInsideFolder] Service To List Folders Inside Folder with ID: ${folderId}")

        // Retrieve the folder by ID
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)

        // Check if the folder exists
        if (folder == null) {
            log.error("Folder with ID $folderId not found")
            throw new RuntimeException("Folder not found: $folderId")
        }

        // Retrieve a list of active folders inside the specified folder from the database
        List<Folder> subFolders = Folder.findAllByFolderAndStatus(folder, 'ACTIVE')

        // Sort the subfolders list by id
        subFolders.sort { it.id }

        // Build FolderData for each subfolder and store them in a list
        List<FolderData> folderDataList = subFolders.collect { buildFolderData(it) }

        return folderDataList
    }

    // Service method to list folders inside the root of a company
    List<FolderData> listFoldersInsideRootFolder(Long companyId) {
        log.info("[listFoldersInsideRootFolder] Service To List Folders Inside Root Folder for Company ID: ${companyId}")

        // Retrieve the company by ID
        Company company = Company.get(companyId)
        securityService.checkAccess(company)

        // Check if the company exists
        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        // Retrieve the root folder for the specified company from the database
        Folder rootFolder = Folder.findByCompanyAndFolderIsNullAndStatus(company, 'ACTIVE')

        // Check if the root folder exists
        if (rootFolder == null) {
            log.error("Root folder not found for Company ID $companyId")
            throw new RuntimeException("Root folder not found for Company ID: $companyId")
        }

        // Retrieve a list of active child folders under the root folder
        List<Folder> childFolders = Folder.findAllByFolderAndStatus(rootFolder, 'ACTIVE')

        // Sort the child folders list by id
        childFolders.sort { it.id }

        // Build FolderData for each child folder and store them in a list
        List<FolderData> folderDataList = childFolders.collect { buildFolderData(it) }

        return folderDataList
    }

    // Service method to update a Folder's name
    FolderData updateFolderName(Long folderId, String name) {
        log.info("[updateFolderName] Service To Update Folder Name with ID: ${folderId}")

        // Check if the folder exists
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)
        if (folder == null) {
            throw new IllegalArgumentException("Folder with id $folderId does not exist")
        }

        // Update the folder
        folder.name = name
        folder.save(flush: true)

        // Return the updated FolderData
        return buildFolderData(folder)
    }

    // Service method to move a Folder to a new parent Folder
    FolderData moveFolder(Long folderId, Long newFolderId) {
        log.info("[moveFolder] Service To Move Folder with ID: ${folderId} to New Parent Folder ID: ${newFolderId}")

        // Check if the folder exists
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)
        if (folder == null) {
            throw new IllegalArgumentException("Folder with id $folderId does not exist")
        }

        // Check if the newFolder exists
        Folder newfolder = Folder.get(newFolderId)
        securityService.checkAccess(newfolder?.company)
        if (newfolder == null) {
            throw new IllegalArgumentException("Folder with id $newFolderId does not exist")
        }
        if (folder.folder == null) {
            throw new IllegalArgumentException("The root folder can't be moved")
        }
        if (newfolder.company.id != folder.company.id) {
            throw new IllegalArgumentException("A folder can only be moved within its company")
        }
        // Moving a folder into itself or one of its subfolders would cut it off from the root
        for (Folder f = newfolder; f != null; f = f.folder) {
            if (f.id == folder.id) {
                throw new IllegalArgumentException("A folder can't be moved inside itself")
            }
        }

        // Move the directory too, like moveDocument does
        Path oldPath = FileLocationUtil.folderPath(folder)
        folder.folder = newfolder
        folder.save(flush: true)
        Path newPath = FileLocationUtil.folderPath(folder)
        if (Files.exists(oldPath)) {
            Files.createDirectories(newPath.parent)
            Files.move(oldPath, newPath)
        }

        // Return the updated FolderData
        return buildFolderData(folder)
    }

    // Service method to delete a Folder by updating its status and recursively delete nested folders and documents
    void deleteFolder(Long folderId) {
        // Log a message indicating the service operation
        log.info("[deleteFolder] Service To Delete Folder with ID: ${folderId}")

        // Retrieve the Folder instance with the given ID from the database
        Folder folder = Folder.get(folderId)
        securityService.checkAccess(folder?.company)

        // Check if the retrieved Folder instance is null and throw an exception if it is
        if (folder == null) {
            throw new RuntimeException("Folder not found");
        }

        // Retrieve the list of documents contained in the folder
        List<Document> documents = Document.findAllByFolder(folder)

        // Update the status of each document to "DELETED"
        documents.each { document ->
            document.status = 'DELETED'
            document.deletionDate = new Date()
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
        folder.deletionDate = new Date()
        folder.save()
    }

    // Service method to archive a Folder by updating its status and recursively archive nested folders and documents
    void archiveFolder(Long folderId) {
        // Log a message indicating the service operation
        log.info("[archiveFolder] Service To Archive Folder with ID: " + folderId);

        // Retrieve the Folder instance with the given ID from the database
        Folder folder = Folder.get(folderId);
        securityService.checkAccess(folder?.company)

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

    // Method to get folder size
    public double calculateTotalQuotaUsed(int folderId) {
        Folder folder = Folder.get(folderId);
        securityService.checkAccess(folder?.company)

        if (folder == null) {
            throw new IllegalArgumentException("Folder with id " + folderId + " does not exist");
        }
        double totalSizeInGB = (double) usedBytes(folder.company) / GB

        log.info("totalSizeInGB: " + totalSizeInGB)
        return totalSizeInGB;
    }

    static final long GB = 1024L * 1024 * 1024

    // Size on disk of everything under the company's root folder, including the recycle bin
    // and archive, since those files are still stored until they are cleaned up
    long usedBytes(Company company) {
        Folder root = Folder.findByCompanyAndFolderIsNull(company)
        if (!root) {
            return 0
        }
        Path rootPath = Paths.get(FileLocationUtil.rootPath()).resolve(root.uuid)
        return Files.exists(rootPath) ? calculateFolderSize(rootPath) : 0
    }

    // Recursive method to calculate folder size
    private long calculateFolderSize(Path folderPath) {
        long totalSize = 0;

        try {
            Files.walkFileTree(folderPath, EnumSet.noneOf(FileVisitOption.class), Integer.MAX_VALUE, new java.nio.file.SimpleFileVisitor<Path>() {
                @Override
                FileVisitResult visitFile(Path file, BasicFileAttributes attrs) {
                    totalSize += attrs.size();
                    return FileVisitResult.CONTINUE;
                }

                @Override
                FileVisitResult visitFileFailed(Path file, IOException exc) {
                    // Handle the error, if necessary
                    return FileVisitResult.CONTINUE;
                }

                @Override
                FileVisitResult postVisitDirectory(Path dir, IOException exc) {
                    // Continue visiting
                    return FileVisitResult.CONTINUE;
                }
            });
        } catch (IOException e) {
            log.error("Error calculating folder size", e);
            // Handle the exception according to your application's requirements
        }

        return totalSize;
    }
}
