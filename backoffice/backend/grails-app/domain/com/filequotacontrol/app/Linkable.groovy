package com.filequotacontrol.app

class Linkable {
    Long id
    String publicLink
    Date publicLinkExpiration
    Long documentId
    Long folderId

    static constraints = {
        publicLink blank: false, nullable: false
        publicLinkExpiration blank: false, nullable: false
        documentId blank: false, nullable: false
        folderId blank: false, nullable: false
    }

    static mapping = {
        table 'LINKABLE'
        publicLink column: 'public_link'
        publicLinkExpiration column: 'public_link_expiration'
        documentId column: 'file_id'
        folderId column: 'folder_id'
        version false
    }
}
