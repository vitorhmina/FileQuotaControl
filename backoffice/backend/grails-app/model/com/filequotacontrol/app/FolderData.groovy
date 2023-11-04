package com.filequotacontrol.app

class FolderData {
    String name
    Date creationDate
    String status

    FolderData(Folder folder) {
        this.name = folder.name
        this.creationDate = folder.creationDate
        this.status = folder.status
    }
}
