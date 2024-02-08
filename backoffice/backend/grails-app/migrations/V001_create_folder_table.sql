CREATE TABLE FOLDER (
                        id             BIGINT AUTO_INCREMENT PRIMARY KEY,
                        name           VARCHAR(255)        NOT NULL,
                        creation_date  DATETIME(6)         NOT NULL,
                        status         VARCHAR(255)        NOT NULL,
                        deleted_date   DATETIME(6)         NULL,
                        user_id        BIGINT              NOT NULL,
                        company_id     BIGINT              NOT NULL,
                        folder_id      BIGINT,

                        FOREIGN KEY (user_id)     REFERENCES USER(id),
                        FOREIGN KEY (company_id)  REFERENCES COMPANY(id)
);


INSERT INTO FOLDER(name, creation_date, status, user_id, company_id)
VALUES ('Company Root', NOW(), 'ACTIVE', 1, 1);

/*
INSERT INTO FOLDER(name, creation_date, status, user_id, company_id, folder_id)
VALUES ('Company Root', NOW(), 'ACTIVE', 1, 1, null);
*/

