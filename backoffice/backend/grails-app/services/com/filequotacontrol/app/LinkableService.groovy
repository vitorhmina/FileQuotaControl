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

        Company company = Company.get(companyId)
        securityService.checkAccess(company)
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

        Company company = Company.get(companyId)
        securityService.checkAccess(company)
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

    // Service method to download a pubic linkable
    File downloadPublicLinkable(String publicLink) {
        log.info("[downloadPublicLinkable] Service To Download Public Linkable with Public Link: $publicLink")

        // Retrieve the Linkable by public link
        Linkable linkable = Linkable.findByPublicLink(publicLink)

        if (linkable == null) {
            log.error("Linkable with public link $publicLink not found")
            throw new RuntimeException("Linkable not found for public link: $publicLink")
        }

        // Determine if the Linkable is associated with a folder or document
        if (linkable.folder != null) {
            if(linkable.document == null){
                return downloadFolder(linkable.folder)
            }
        } else if (linkable.document != null) {
            // Download the document file
            return downloadDocumentFile(linkable.document)
        } else {
            log.error("Linkable with public link $publicLink is not associated with a folder or document")
            throw new RuntimeException("Invalid Linkable association")
        }
    }

    // Service method to download a company linkable
    File downloadCompanyLinkable(String publicLink, Long companyId) {
        log.info("[downloadCompanyLinkable] Service To Download Company Linkable with Public Link: $publicLink and companyId: $companyId")

        User loggedInUser = securityService.currentUser()
        if(loggedInUser==null){
            log.info("LoggedInUser=null")
        }
        log.info("User id: ${loggedInUser.id}");

        Company company = Company.get(companyId)
        securityService.checkAccess(company)

        UserCompany userCompany = UserCompany.findByUserAndCompany(loggedInUser, company)

        if (userCompany == null) {
            log.error("User is not associated with the specified company")
            throw new RuntimeException("User is not associated with the specified company")
        }

        // Retrieve the Linkable by public link
        Linkable linkable = Linkable.findByPublicLink(publicLink)

        if (linkable == null) {
            log.error("Linkable with public link $publicLink not found")
            throw new RuntimeException("Linkable not found for public link: $publicLink")
        }

        // Determine if the Linkable is associated with a folder or document
        if (linkable.folder != null) {
            if(linkable.document == null){
                return downloadFolder(linkable.folder)
            }
        } else if (linkable.document != null) {
            // Download the document file
            return downloadDocumentFile(linkable.document)
        } else {
            log.error("Linkable with public link $publicLink is not associated with a folder or document")
            throw new RuntimeException("Invalid Linkable association")
        }
    }

    // Service method to download a document file
    public File downloadDocumentFile(Document document) {
        log.info("[downloadDocumentFile] Service To Download Document File: ${document.name}");

        try {
            // Define the base path (C:/filequotacontrol/server)
            Path basePath = Paths.get(FileLocationUtil.rootPath());

            // Get the folder path for the document
            Path folderPath = getFolderPath(basePath, document.getFolder());

            // Extract the extension from files in the folderPath
            File[] files = folderPath.toFile().listFiles();
            String documentUuidWithExtension = null;

            if (files != null) {
                for (File file : files) {
                    String fileName = file.getName();
                    if (fileName.startsWith(document.getUuid())) {
                        documentUuidWithExtension = fileName;
                        break;
                    }
                }
            }

            if (documentUuidWithExtension == null) {
                throw new FileNotFoundException("Document file not found on the server");
            }

            Path documentPath = folderPath.resolve(documentUuidWithExtension);

            // Read the file content from the server
            byte[] fileContent = Files.readAllBytes(documentPath);

            // Extract extension from the document name
            String documentExtension = documentPath.toString().substring(documentPath.toString().lastIndexOf('.'));

            // Combine the document uuid and extension
            String finalDocumentName = document.getName() + documentExtension;

            // Create the destination path within the user's home directory
            // Adjust the path as needed for your use case
            Path destinationPath = Paths.get(System.getProperty("user.home"), "Downloads", finalDocumentName);
            log.info("content:: " + destinationPath);

            // Write the file content to the destination file
            Files.write(destinationPath, fileContent);

            return destinationPath.toFile();
        } catch (IOException e) {
            log.error("Error downloading document file from the server", e);
            // Handle the exception according to your application's requirements
            throw new RuntimeException("Error downloading document file from the server", e);
        }
    }

    // Service method to download a folder
    File downloadFolder(Folder folder) {
        log.info("[downloadFolder] Service To Download Folder: ${folder.name}")

        try {
            // Get the base path
            Path basePath = Paths.get(FileLocationUtil.rootPath());

            // Create the full path for the folder
            Path folderPath = getFolderPath2(folder, basePath);

            // Create a temporary zip file to store the contents of the folder
            Path zipFilePath = Files.createTempFile("folder", ".zip");

            try (ZipOutputStream zipOutputStream = new ZipOutputStream(Files.newOutputStream(zipFilePath))) {
                // Create a file visitor to iterate through all files and subdirectories in the folder
                Files.walkFileTree(folderPath, new HashSet<>(), Integer.MAX_VALUE, new FileVisitor<Path>() {
                    @Override
                    public FileVisitResult preVisitDirectory(Path dir, BasicFileAttributes attrs) throws IOException {
                        // Create an entry for the directory in the zip file
                        String relativePath = folderPath.relativize(dir).toString();
                        String directoryName = dir.getFileName().toString();

                        folder = Folder.findByUuid(directoryName);
                        String folderName = folder.getName();

                        if (!relativePath.isEmpty()) {
                            zipOutputStream.putNextEntry(new ZipEntry(folderName + "/"));
                            zipOutputStream.closeEntry();
                        }
                        return FileVisitResult.CONTINUE;
                    }

                    @Override
                    public FileVisitResult visitFile(Path file, BasicFileAttributes attrs) throws IOException {
                        // Add each file to the zip file entry
                        String relativePath = folderPath.relativize(file).toString();

                        Path fileNamePath = file.getFileName();
                        String fileNameWithoutExtension = FilenameUtils.removeExtension(fileNamePath.toString());
                        Document document = Document.findByUuid(fileNameWithoutExtension);
                        String documentName = document.getName();

                        zipOutputStream.putNextEntry(new ZipEntry(documentName));
                        Files.copy(file, zipOutputStream);
                        zipOutputStream.closeEntry();
                        return FileVisitResult.CONTINUE;
                    }

                    @Override
                    public FileVisitResult visitFileFailed(Path file, IOException exc) throws IOException {
                        // Handle failed visit
                        log.error("Failed to visit file: {}", file.toString());
                        return FileVisitResult.CONTINUE;
                    }

                    @Override
                    public FileVisitResult postVisitDirectory(Path dir, IOException exc) throws IOException {
                        // Post-visit directory
                        return FileVisitResult.CONTINUE;
                    }
                });
            }

            // Move the zip file to the user's downloads directory
            Path destinationPath = Paths.get(System.getProperty("user.home"), "Downloads", folder.getName() + ".zip");
            Files.move(zipFilePath, destinationPath, StandardCopyOption.REPLACE_EXISTING);

            return destinationPath.toFile();
        } catch (IOException e) {
            log.error("Error downloading folder from the server", e);
            // Handle the exception according to your application's requirements
            throw new RuntimeException("Error downloading folder from the server", e);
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

    // Recursive method to get the full path for the folder
    private Path getFolderPath2(Folder folder, Path basePath) {
        // Get the parent folder's path
        String parentFolderUuid = folder.getFolder() != null ? folder.getFolder().getUuid() : "";
        Path parentFolderPath = basePath.resolve(parentFolderUuid);

        // Use recursion to get the full path for the parent folder if it exists
        if (parentFolderUuid != null && !parentFolderUuid.isEmpty()) {
            parentFolderPath = getFolderPath2(folder.getFolder(), basePath);
        }

        // Append the current folder's UUID to the parent folder's path
        return parentFolderPath.resolve(folder.getUuid());
    }
}
