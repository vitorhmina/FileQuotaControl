package com.filequotacontrol.app

class DocumentData {
    String title
    String description
    Date creationDate
    String status

    DocumentData() {

    }

    DocumentData(Document document) {
        this.title = document.title
        this.description = document.description
        this.creationDate = document.creationDate
        this.status = document.status
    }
}
