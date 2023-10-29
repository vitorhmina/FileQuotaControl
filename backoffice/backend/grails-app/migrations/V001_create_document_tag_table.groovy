databaseChangeLog = {
    changeSet(author: "script", id: "V001_document_tag_table") {
        sqlFile(
                dbms: "mariadb",
                encoding: "utf8",
                endDelimiter: ";",
                path: "V001_create_document_tag_table.sql",
                relativeToChangelogFile: "true",
                splitStatements: "true",
                stripComments: "true"
        )
    }
}
