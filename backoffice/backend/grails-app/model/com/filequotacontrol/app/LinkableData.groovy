package com.filequotacontrol.app

class LinkableData {
    String publicLink
    Date publicLinkExpiration
    String linkType
    Integer linkableId
    // The company a company link is shared with, which its URL needs
    Long companyId

    LinkableData(Linkable linkable) {
        this.publicLink = linkable.publicLink
        this.publicLinkExpiration = linkable.publicLinkExpiration
        this.linkType = linkable.linkType
        this.linkableId = linkable.id
        this.companyId = linkable.company?.id
    }
}
