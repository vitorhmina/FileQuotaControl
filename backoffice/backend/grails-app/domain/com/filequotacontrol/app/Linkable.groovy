package com.filequotacontrol.app

class Linkable {
    Long id
    String publicLink
    Date publicLinkExpiration
    String linkType
    Document document
    Folder folder
    Company company

    static constraints = {
        publicLink blank: false, nullable: false
        publicLinkExpiration blank: false, nullable: false
        linkType blank: false, nullable: false
        document nullable: true
        folder nullable: true
        company nullable: true
    }

    static mapping = {
        table 'LINKABLE'
        publicLink column: 'public_link'
        publicLinkExpiration column: 'public_link_expiration'
        linkType column: 'link_type'
        document column: 'document_id'
        folder column: 'folder_id'
        company column: 'company_id'
        version false
    }
}
