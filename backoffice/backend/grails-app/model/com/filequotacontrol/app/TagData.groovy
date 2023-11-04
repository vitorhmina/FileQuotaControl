package com.filequotacontrol.app

class TagData {
    String label
    String color

    TagData(Tag tag) {
        this.label = tag.label
        this.color = tag.color
    }
}
