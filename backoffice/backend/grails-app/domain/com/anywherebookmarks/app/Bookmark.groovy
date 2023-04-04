package com.anywherebookmarks.app

class Bookmark {
	String uuid
	String url
	String title

	static constraints = {
		uuid blank: false, nullable: false
		url blank: false, nullable: false
		title blank: false, nullable: false
	}

	static mapping = {
		table "BOOKMARK"
		id generator: "native"
		version false
	}
}
