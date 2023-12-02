package com.filequotacontrol.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class TagService {

    CompanyService companyService;
    TagService tagService;

    // Service method to create a Tag
    TagData createTag(TagData tagData, Long companyId) {
        log.info("[createTag] Service To Create Tag for Company ID: ${companyId}")

        Company company = companyService.getCompanyById(companyId)
        if (company == null) {
            log.error("Company with ID $companyId not found")
            throw new RuntimeException("Company not found: $companyId")
        }

        // Create a new Tag instance and save it
        Tag newTag = new Tag([
                label: tagData.label,
                color: tagData.color,
                company: company
        ]).save();

        return buildTagData(newTag)
    }

    // Service method to get Tag by ID
    Tag getTagById(Long id) {
        // Log a message indicating the service operation
        log.info("[getTagById] Service To Get Tag By ID");


        // Check if the input 'id' is null or less than 1 and throw an exception if it is
        if (id == null || id < 1) {
            throw new IllegalArgumentException("Invalid ID");
        }

        // Retrieve the Tag instance with the given ID from the database
        Tag tag = Tag.get(id);

        // Check if the retrieved Tag instance is null and throw an exception if it is
        if (tag == null) {
            throw new RuntimeException("Tag not found");
        }

        // Return the tag object
        return tag;
    }

    // Service method to list Tags
    List<TagData> listTags() {
        // Log a message indicating the service operation
        log.info("[listTags] Service To List Tags")

        // Retrieve a list of all tags from the database
        List<Tag> tags = Tag.list()

        // Sort the tags list by id
        tags.sort { it.id }

        // Build TagData for each Tag and store them in a list
        List<TagData> tagDataList = tags.collect { buildTagData(it) }

        return tagDataList
    }

    // Service method to list Tags for a specific company
    List<TagData> listCompanyTags(Long companyId) {
        // Log a message indicating the service operation
        log.info("[listCompanyTags] Service To List Tags for Company ID: ${companyId}")

        // Retrieve the company by ID
        Company company = companyService.getCompanyById(companyId)

        // Retrieve a list of tags for the specified company from the database
        List<Tag> tags = Tag.findAllByCompany(company)

        // Sort the tags list by id
        tags.sort { it.id }

        // Build TagData for each Tag and store them in a list
        List<TagData> tagDataList = tags.collect { buildTagData(it) }

        return tagDataList
    }

    // Service method to update a Tag
    TagData updateTag(Long tagId, String label, String color) {
        // Check if the tag exists
        Tag tag = Tag.get(tagId)
        if (tag == null) {
            throw new IllegalArgumentException("Tag with id $tagId does not exist")
        }

        // Update the tag
        tag.label = label
        tag.color = color
        tag.save(flush: true)

        // Return the updated TagData
        return buildTagData(tag)
    }

    // Service method to delete a Tag
    void deleteTag(Long tagId) {
        // Check if the tag exists
        Tag tag = tagService.getTagById(tagId)
        if (tag == null) {
            throw new IllegalArgumentException("Tag with id $tagId does not exist")
        }

        // Delete the tag
        tag.delete()
    }

    // A private method to build TagData from Tag
    private static buildTagData(Tag tag) {
        // Verify if the input tag is not null
        if (tag == null) {
            throw new IllegalArgumentException("Tag is null");
        }

        // Build TagData and return it
        return new TagData(tag);
    }
}
