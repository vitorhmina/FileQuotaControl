package com.filequotacontrol.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class TagAssociationService {

    TagAssociationService tagAssociationService;
    TagService tagService;
    FolderService folderService;
    DocumentService documentService;

    TagAssociationData assignTagDocument(Long tagId, Long documentId) {
        log.info("[assignTagDocument] Service To Assign a Tag to Document ID: ${documentId}")

        Tag tag = tagService.getTagById(tagId)
        if (tag == null) {
            log.error("Tag with ID $tagId not found")
            throw new RuntimeException("Tag not found: $tagId")
        }

        Document document = documentService.getDocumentById(documentId)
        if (document == null) {
            log.error("Document with ID $documentId not found")
            throw new RuntimeException("Document not found: $documentId")
        }

        TagAssociation tagAssociation = tagAssociationService.createTagAssociation()

        tagAssociation.tag = tag;
        tagAssociation.document = document;

        // Save the tagAssociation
        tagAssociation.save();

        return buildTagAssociationData(tagAssociation)
    }

    TagAssociationData assignTagFolder(Long tagId, Long folderId) {
        log.info("[assignTagFolder] Service To Assign a Tag to Folder ID: ${folderId}")

        Tag tag = tagService.getTagById(tagId)
        if (tag == null) {
            log.error("Tag with ID $tagId not found")
            throw new RuntimeException("Tag not found: $tagId")
        }

        Folder folder = folderService.getFolderById(folderId)
        if (folder == null) {
            log.error("Folder with ID $folderId not found")
            throw new RuntimeException("Folder not found: $folderId")
        }

        TagAssociation tagAssociation = tagAssociationService.createTagAssociation()

        tagAssociation.tag = tag;
        tagAssociation.folder = folder;

        // Save the tagAssociation
        tagAssociation.save();

        return buildTagAssociationData(tagAssociation)
    }

    TagAssociation createTagAssociation() {
        log.info("[createTag] Service To Create Linkable")

        // Create a new TagAssociation instance
        TagAssociation tagAssociation = new TagAssociation(
                tag: null,
                folder: null,
                document: null
        );

        return tagAssociation
    }

    // A private method to build TagAssociationData from TagAssociation
    private static buildTagAssociationData(TagAssociation tagAssociation) {
        // Verify if the input tagAssociation is not null
        if (tagAssociation == null) {
            throw new IllegalArgumentException("TagAssociation is null");
        }

        // Build TagAssociationData and return it
        return new TagAssociationData(tagAssociation);
    }
}
