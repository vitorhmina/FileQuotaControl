package com.workforcemanagement.app

class BookmarkData {
	String uuid
	String url
	String title

	BookmarkData(Bookmark bookmark) {
		this.uuid = bookmark.uuid
		this.url = bookmark.url
		this.title = bookmark.title
	}
}
