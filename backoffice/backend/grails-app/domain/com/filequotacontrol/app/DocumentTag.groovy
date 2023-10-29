package com.filequotacontrol.app

class DocumentTag {
    Long id
    Long documentId
    Long tagId
    Document document
    Tag tag

    static constraints = {
        id generator: 'assigned'
        documentId blank: false, nullable: false
        tagId blank: false, nullable: false
    }

    static mapping = {
        id column: 'id', generator: 'identity'
        documentId column: 'document_id'
        tagId column: 'tag_id'
        document column: 'documentId', joinTable: [name: 'DOCUMENT', key: 'id']
        tag column: 'tagId', joinTable: [name: 'TAG', key: 'id']
        version false
    }
}
