package com.filequotacontrol.app

class TagData {
    String label
    String color
    Long companyId

    TagData() {

    }

    TagData(Tag tag) {
        this.label = tag.label
        this.color = tag.color
        this.companyId = tag.companyId
    }
}
