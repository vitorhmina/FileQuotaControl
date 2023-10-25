package com.workforcemanagement.app

import groovy.util.logging.Slf4j

@Slf4j("log")
class BookmarkService {

	// Mock Service To Save Bookmark
	BookmarkData saveBookmarkSample(String url, String title) {
		log.info("[saveBookmarkSample] Mock Service To Save Bookmark")

		Bookmark bookmark = new Bookmark([
			uuid : UUID.randomUUID().toString(),
			url  : url,
			title: title
		]).save()

		return buildBookmarkData(bookmark)
	}

	// Mock Service To Retrieve Two Sample Bookmarks In List
	List<BookmarkData> retrieveBookmarksSample() {
		log.info("[retrieveBookmarksSample] Mock Service To Return Bookmarks")

		// Find All Bookmarks Without Filters
		List<Bookmark> bookmarkList = Bookmark.findAll()

		// Build BookmarkData List From Retrieved Bookmarks
		List<BookmarkData> bookmarkDataList = bookmarkList?.collect { bookmark ->
			return buildBookmarkData(bookmark)
		}

		return bookmarkDataList
	}

	private static buildBookmarkData(Bookmark bookmark) {
		return new BookmarkData(bookmark)
	}
}
