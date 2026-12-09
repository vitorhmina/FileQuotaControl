# File Quota Control

A web app where companies keep their files within a storage quota. People upload files, organise them in folders, tag them, archive them, and share them with links that expire. An administrator manages users, companies and how much space each company gets.

It was a group project for Project III in the Informatics Engineering degree at the Polytechnic Institute of Viana do Castelo, in 2023–2024.

**Stack:** Angular 15, Grails 5 (Groovy), GORM and Hibernate, Liquibase, MariaDB, nginx, Docker Compose

![Logging in, picking a company, opening a folder, uploading a file and sharing it with a public link](docs/demo.gif)

There's also a [longer video](https://youtu.be/M-OYNWQiahU) from when the project was presented, before the interface was cleaned up.

## Features

- **Folders and files.** Upload, rename, move, tag with coloured labels, archive, or delete. Deleted items go to the recycle bin, where they can be restored for 30 days.
- **Quota.** Each company has a quota in GB. The sidebar shows how much is used, and an upload that would go over it is refused.
- **Links.** Share a file or folder with a public link, which anyone can open, or with a company link, which only works for members of that company once they log in. Links expire after the number of days chosen, and folders download as a ZIP.
- **Teams.** A company's owner adds other users to it and chooses their role.
- **Administration.** The admin sees every user and company, creates them for other people, and sets each company's quota.

## Architecture

![Architecture: the user's browser talks to an Angular app served by nginx, which passes API calls to a Grails backend that uses MariaDB and a volume for the files](docs/architecture.drawio.svg)

nginx serves the Angular app and passes everything under `/backend` to the Grails API, so the browser only talks to one address. The API keeps users, companies, folders, tags and links in MariaDB, and the files themselves in a Docker volume, in one directory per folder. Liquibase creates the tables on the first start.

## Run it

You need Docker.

```bash
git clone https://github.com/vitorhmina/FileQuotaControl.git
cd FileQuotaControl
docker compose up --build
```

The first build downloads every dependency and takes around 10 minutes. When the backend has logged `Grails application running`, open [localhost:1212](http://localhost:1212).

Log in as `admin` with the password `admin`, or click **Register** to make a normal account. A normal user creates a company from the sidebar and becomes its owner, and the company starts with a 100 GB quota.

### Working on the backend

Rebuilding the backend image takes a few minutes. While changing the backend, run it from the source instead:

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d
```

After a change, `docker compose -f docker-compose.yml -f docker-compose.dev.yml restart backend` compiles and starts it again in about a minute.

### Tests

`tests/api_test.py` checks the running app through its API:

- logins and tokens
- access between users and companies
- the quota
- moving files and folders
- public and company links

It only needs Python:

```bash
python tests/api_test.py
```
