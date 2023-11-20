package com.filequotacontrol.app

import grails.converters.JSON
import groovy.util.logging.Slf4j

@Slf4j("log")
class TagController {

    TagService tagService

    // Controller method to create a Tag
    def createTag() {
        def requestData = request.getJSON() as Map
        TagData tagData = new TagData(
                label: requestData.label,
                color: requestData.color
        )

        Long companyId = requestData.companyId

        TagData result = tagService.createTag(tagData, companyId)
        render(result as JSON)
    }


    def listTags() {
        // Call the TagService to retrieve a list of all tags
        List<TagData> tags = tagService.listTags()

        // Render the list of tags as JSON
        render(tags as JSON)
    }

    def listCompanyTags() {
        def companyId = params.getLong('companyId')

        // Call the TagService to retrieve a list of tags for the specified company
        List<TagData> tags = tagService.listCompanyTags(companyId)

        // Render the list of tags as JSON
        render(tags as JSON)
    }
}
