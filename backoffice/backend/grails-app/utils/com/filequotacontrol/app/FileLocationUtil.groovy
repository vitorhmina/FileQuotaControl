package com.filequotacontrol.app

import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.Paths

class FileLocationUtil {
	static String configurationDir(String applicationName) {
		String APP_HOME = "${ applicationName.toUpperCase() }_HOME"
		String home = System.getenv(APP_HOME)
		if (!home) {
			if (System.getProperty("os.name").toLowerCase().contains('windows')) {
				home = "C:/$applicationName"
			} else {
				home = "/etc/$applicationName"
			}
		}
		return home
	}

	// Where uploaded files are kept: STORAGE_DIR if it's set (the Docker volume), otherwise a
	// "server" folder next to the config, which is C:/filequotacontrol/server on Windows
	static String rootPath() {
		return System.getenv('STORAGE_DIR') ?: "${ configurationDir('filequotacontrol') }/server"
	}

	// Folders are stored as nested directories named by their uuid, starting from the company's
	// root folder
	static Path folderPath(Folder folder) {
		Path base = Paths.get(rootPath())
		return folder ? folderPath(folder.folder).resolve(folder.uuid) : base
	}

	// Documents are stored as <uuid>.<extension> inside their folder. The extension isn't kept
	// in the database, so the file is found by its uuid.
	static Path documentPath(Document document) {
		Path dir = folderPath(document.folder)
		if (!Files.isDirectory(dir)) {
			return null
		}
		return Files.list(dir).withCloseable { files ->
			files.filter { it.fileName.toString().startsWith(document.uuid + '.') }.findFirst().orElse(null)
		}
	}

	// The name a document is downloaded with: its name, plus the extension if it doesn't have it
	static String downloadName(Document document, Path file) {
		String fileName = file.fileName.toString()
		String extension = fileName.substring(fileName.indexOf('.'))
		return document.name.endsWith(extension) ? document.name : document.name + extension
	}
}
