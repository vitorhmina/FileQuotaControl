package com.filequotacontrol.app

import groovy.transform.TupleConstructor

// A file to send back from a download: the name the user gets, where to read it from, and
// whether it's a temporary file (a folder zip) to delete once sent
@TupleConstructor
class DownloadFile {
	String name
	File file
	boolean temporary
}
