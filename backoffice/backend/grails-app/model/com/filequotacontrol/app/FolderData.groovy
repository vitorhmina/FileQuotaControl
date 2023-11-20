package com.filequotacontrol.app

class FolderData {
    String name
    Date creationDate
    String status
    Long companyId

    FolderData() {

    }

    FolderData(Folder folder) {
        this.name = folder.name
        this.creationDate = folder.creationDate
        this.status = folder.status
        this.companyId = folder.companyId
    }
}
