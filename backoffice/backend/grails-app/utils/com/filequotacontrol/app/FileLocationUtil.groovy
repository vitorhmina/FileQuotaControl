package com.filequotacontrol.app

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
}
