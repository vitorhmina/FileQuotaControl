package com.filequotacontrol.app

class DocumentData {
    String title
    String description
    Date creationDate
    String status
    Date deletedDate

    DocumentData() {

    }

    DocumentData(Document document) {
        this.title = document.title
        this.description = document.description
        this.creationDate = document.creationDate
        this.status = document.status
        this.documentId = document.id
        this.deletedDate = document.deletedDate
    }
}