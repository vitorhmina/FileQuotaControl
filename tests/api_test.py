"""Checks the running app through its API: logins, access between users and companies, the
quota, links and downloads. Start the app with Docker Compose first, then run

    python tests/api_test.py

It only needs Python. Each run signs up two new users, so it can be run again on the same data.
"""
import io
import json
import sys
import urllib.error
import urllib.request
import uuid
import zipfile

API = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:1212/backend"
ok = True


# Sends a JSON body, or a multipart form when there are files
def call(method, path, body=None, token=None, files=None):
    headers = {}
    data = None
    if token:
        headers["Authorization"] = "Bearer " + token
    if files is not None:
        boundary = uuid.uuid4().hex
        parts = []
        for k, v in (body or {}).items():
            parts.append(f'--{boundary}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
        for k, (name, content) in files.items():
            parts.append(f'--{boundary}\r\nContent-Disposition: form-data; name="{k}"; filename="{name}"\r\n'
                         f'Content-Type: application/octet-stream\r\n\r\n'.encode() + content + b"\r\n")
        data = b"".join(parts) + f"--{boundary}--\r\n".encode()
        headers["Content-Type"] = f"multipart/form-data; boundary={boundary}"
    elif body is not None:
        data = json.dumps(body).encode()
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(API + path, data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req) as r:
            return r.status, r.read(), dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, e.read(), dict(e.headers)


def js(raw):
    try:
        return json.loads(raw)
    except Exception:
        return raw[:200]


def check(name, cond, detail=""):
    global ok
    ok &= bool(cond)
    print(("PASS " if cond else "FAIL ") + name + (f"  [{detail}]" if detail and not cond else ""))


def login(user, pw):
    s, b, _ = call("POST", "/login", {"username": user, "password": pw})
    return s, js(b)



admin = login("admin", "admin")[1]
admin = admin.get("token") if isinstance(admin, dict) else None
check("admin can log in", admin)
s, b = login("admin", "wrong")
check("wrong password is 401", s == 401, s)
s, _, _ = call("GET", "/company/list")
check("no token is 401", s == 401, s)

tag = uuid.uuid4().hex[:6]
tokens, ids = {}, {}
for name in ("alice", "bob"):
    u = f"{name}{tag}"
    s, b, _ = call("POST", "/user/register", {"username": u, "firstName": name.title(), "lastName": "Test",
                                              "email": f"{u}@example.com", "password": "secret123"})
    check(f"{name} can sign up", s == 200, (s, b[:200]))
    s, b = login(u, "secret123")
    tokens[name] = b.get("token") if isinstance(b, dict) else None
    ids[name] = b.get("userId") if isinstance(b, dict) else None
    check(f"{name} can log in", tokens[name], (s, b))
alice, bob = tokens["alice"], tokens["bob"]

s, b, _ = call("GET", "/user/list", token=alice)
check("a normal user can't list users", s == 403, s)
s, b, _ = call("GET", "/user/list", token=admin)
check("listed users don't include tokens", s == 200 and all(not u.get("token") for u in js(b)), (s, b[:200]))
s, b, _ = call("GET", f"/user/get/{ids['alice']}", token=bob)
check("bob can't read alice's account", s == 403, s)

s, b, _ = call("POST", "/company/register", {"title": f"Acme {tag}"}, token=alice)
check("alice registers a company", s == 200, (s, b[:300]))
cid = js(b)["companyId"]
s, b, _ = call("GET", f"/folder/getRoot/{cid}", token=alice)
check("the company has a root folder", s == 200, (s, b[:300]))
root = js(b)["folderId"]
s, b, _ = call("GET", f"/folder/getRoot/{cid}", token=bob)
check("bob can't see alice's company", s == 403, (s, b[:200]))
s, b, _ = call("POST", "/userCompany/create", {"role": "Owner", "userId": ids["bob"], "companyId": cid}, token=bob)
check("bob can't add himself to alice's company", s == 403, (s, b[:200]))

s, b, _ = call("POST", "/folder/create", {"name": "Reports", "companyId": cid, "folderId": root}, token=alice)
check("alice creates a subfolder", s == 200, (s, b[:200]))
sub = js(b)["folderId"]
s, b, _ = call("POST", "/folder/create", {"name": "2026", "companyId": cid, "folderId": sub}, token=alice)
subsub = js(b)["folderId"]
s, b, _ = call("PUT", f"/folder/move/{sub}", {"newFolderId": subsub}, token=alice)
check("a folder can't be moved into its own subfolder", s == 400, (s, b[:200]))

content = b"hello quota\n" * 1000
s, b, _ = call("POST", "/document/create", {"folderId": root, "name": "notes", "description": "first"}, token=alice,
               files={"file": ("notes.txt", content)})
check("alice uploads a file", s == 200, (s, b[:300]))
doc = js(b)["documentId"]
s, b, _ = call("POST", "/document/create", {"folderId": sub, "name": "x"}, token=bob, files={"file": ("x.txt", b"x")})
check("bob can't upload into alice's folder", s == 403, (s, b[:200]))

s, b, _ = call("PUT", f"/document/move/{doc}", {"newFolderId": sub}, token=alice)
check("alice moves the file into Reports", s == 200, (s, b[:200]))

s, b, _ = call("GET", f"/company/calculateUsedQuota/{cid}", token=alice)
used = js(b).get("usedQuota") if s == 200 else None
check("the used quota counts the file", used and abs(used * 1024**3 - len(content)) < 1, (s, b[:200]))

s, b, _ = call("PUT", f"/company/update/{cid}", {"newTitle": f"Acme {tag}", "newQuota": 1000}, token=alice)
check("an owner can't raise their own quota", s == 403, (s, b[:200]))
s, b, _ = call("PUT", f"/company/update/{cid}", {"newTitle": f"Acme {tag} Ltd", "newQuota": 100}, token=alice)
check("an owner can still rename the company", s == 200, (s, b[:200]))
s, b, _ = call("PUT", f"/company/update/{cid}", {"newTitle": f"Acme {tag}", "newQuota": 0}, token=admin)
check("the admin changes the quota", s == 200, (s, b[:200]))
s, b, _ = call("POST", "/document/create", {"folderId": root, "name": "big"}, token=alice, files={"file": ("big.bin", b"x" * 10)})
check("an upload over the quota is refused with 413", s == 413, (s, b[:200]))
call("PUT", f"/company/update/{cid}", {"newTitle": f"Acme {tag}", "newQuota": 100}, token=admin)

s, b, _ = call("POST", "/linkable/public/documentLink", {"interval": 7, "documentId": doc}, token=alice)
check("alice makes a public document link", s == 200, (s, b[:200]))
link = js(b)["publicLink"]
s, b, h = call("GET", f"/download/public/{link}")
check("the moved file downloads without logging in", s == 200 and b == content, (s, b[:200]))
check("the download is named after the document", "notes.txt" in h.get("Content-Disposition", ""), h.get("Content-Disposition"))

s, b, _ = call("POST", "/linkable/public/folderLink", {"interval": 1, "folderId": root}, token=alice)
s, b, h = call("GET", f"/download/public/{js(b)['publicLink']}")
names = sorted(zipfile.ZipFile(io.BytesIO(b)).namelist()) if s == 200 else []
check("the folder downloads as a ZIP with its subfolders", names == ["Reports/", "Reports/2026/", "Reports/notes.txt"], (s, names, b[:200]))

s, b, _ = call("POST", "/linkable/company/documentLink", {"interval": 1, "documentId": doc, "companyId": cid}, token=alice)
check("alice shares the file with her company", s == 200, (s, b[:200]))
clink = js(b)["publicLink"]
s, b, _ = call("GET", f"/download/company/{cid}/{clink}", token=alice)
check("a member can use the company link", s == 200 and b == content, s)
s, b, _ = call("GET", f"/download/company/{cid}/{clink}", token=bob)
check("someone outside the company can't", s == 403, s)
s, b, _ = call("GET", f"/download/public/{clink}")
check("a company link doesn't work as a public one", s == 404, s)
s, b, _ = call("GET", "/download/public/not-a-real-link")
check("an unknown link is 404", s == 404, s)

s, b, _ = call("DELETE", f"/document/delete/{doc}", token=alice)
check("alice deletes the file", s == 200, (s, b[:200]))
s, b, _ = call("GET", f"/download/public/{link}")
check("a deleted file's link stops working", s == 404, s)

s, _, _ = call("DELETE", "/logout", token=alice)
s, b, _ = call("GET", f"/folder/getRoot/{cid}", token=alice)
check("the token stops working after logout", s == 401, s)

print("ALL PASSED" if ok else "SOME FAILED")
sys.exit(0 if ok else 1)
