package com.filequotacontrol.app

class LinkableData {
    String publicLink
    Date publicLinkExpiration
    String linkType
    Integer linkableId

    LinkableData(Linkable linkable) {
        this.publicLink = linkable.publicLink
        this.publicLinkExpiration = linkable.publicLinkExpiration
        this.linkType = linkable.linkType
        this.linkableId = linkable.id
    }
}
