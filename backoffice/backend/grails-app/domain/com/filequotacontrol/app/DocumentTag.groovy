package com.filequotacontrol.app

class DocumentTag {
    Long id
    Document document
    Tag tag

    static constraints = {
        document blank: false, nullable: false
        tag blank: false, nullable: false
    }

    static mapping = {
        table 'DOCUMENT_TAG'
        document column: 'document_id'
        tag column: 'tag_id'
        version false
    }
}
