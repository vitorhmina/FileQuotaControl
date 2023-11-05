package com.filequotacontrol.app

class DocumentTag {
    Long id
    Long documentId
    Long tagId

    static constraints = {
        documentId blank: false, nullable: false
        tagId blank: false, nullable: false
    }

    static mapping = {
        table 'DOCUMENT_TAG'
        documentId column: 'document_id'
        tagId column: 'tag_id'
        version false
    }
}
