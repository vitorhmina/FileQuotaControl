package com.filequotacontrol.app

class Linkable {
    Long id
    String publicLink
    Date publicLinkExpiration
    Long documentId
    Long folderId
    Document document
    Folder folder

    static constraints = {
        id generator: 'assigned'
        publicLink blank: false, nullable: false
        publicLinkExpiration blank: false, nullable: false
        documentId blank: false, nullable: false
        folderId blank: false, nullable: false
    }

    static mapping = {
        id column: 'id', generator: 'identity'
        publicLink column: 'public_link'
        publicLinkExpiration column: 'public_link_expiration'
        documentId column: 'file_id'
        folderId column: 'folder_id'
        document column: 'documentId', joinTable: [name: 'DOCUMENT', key: 'id']
        folder column: 'folderId', joinTable: [name: 'FOLDER', key: 'id']
        version false
    }
}
