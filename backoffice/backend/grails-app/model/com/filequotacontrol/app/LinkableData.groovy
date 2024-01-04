package com.filequotacontrol.app

class LinkableData {
    String publicLink
    Date publicLinkExpiration
    Integer linkableId

    LinkableData(Linkable linkable) {
        this.publicLink = linkable.publicLink
        this.publicLinkExpiration = linkable.publicLinkExpiration
        this.linkableId = linkable.id
    }
}
