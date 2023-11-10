package com.filequotacontrol.app

class Linkable {
    Long id
    String publicLink
    Date publicLinkExpiration
    Document document
    Folder folder

    static constraints = {
        publicLink blank: false, nullable: false
        publicLinkExpiration blank: false, nullable: false
        document blank: false, nullable: false
        folder blank: false, nullable: false
    }

    static mapping = {
        table 'LINKABLE'
        publicLink column: 'public_link'
        publicLinkExpiration column: 'public_link_expiration'
        document column: 'file_id'
        folder column: 'folder_id'
        version false
    }
}
