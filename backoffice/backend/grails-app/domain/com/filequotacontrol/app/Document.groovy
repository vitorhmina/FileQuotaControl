package com.filequotacontrol.app

class Document {
    Long id
    String title
    String description
    Date creationDate
    String status
    Long userId
    Long companyId
    Long folderId
    User user
    Company company
    Folder folder

    static constraints = {
        id generator: 'assigned'
        title blank: false, nullable: false
        description nullable: true
        creationDate blank: false, nullable: false
        status blank: false, nullable: false
        userId blank: false, nullable: false
        companyId blank: false, nullable: false
        folderId nullable: true
    }

    static mapping = {
        id column: 'id', generator: 'identity'
        title column: 'title'
        description column: 'description'
        creationDate column: 'creation_date'
        status column: 'status'
        userId column: 'user_id'
        companyId column: 'company_id'
        folderId column: 'folder_id'
        user column: 'userId', joinTable: [name: 'USER', key: 'id']
        company column: 'companyId', joinTable: [name: 'COMPANY', key: 'id']
        folder column: 'folderId', joinTable: [name: 'FOLDER', key: 'id']
        version false
    }
}
