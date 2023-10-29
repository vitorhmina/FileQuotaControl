CREATE TABLE DOCUMENT_TAG (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    document_id  BIGINT              NOT NULL,
    tag_id       BIGINT              NOT NULL,
    FOREIGN KEY (document_id) REFERENCES DOCUMENT(id),
    FOREIGN KEY (tag_id)  REFERENCES TAG(id)
);

INSERT INTO DOCUMENT_TAG (document_id, tag_id)
VALUES (1, 1);

