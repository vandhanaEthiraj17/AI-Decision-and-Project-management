import urllib.request
import urllib.error
import json
import sys

url = "http://localhost:8000/auth/register"
data = json.dumps({"username": "pytest3", "email": "pytest3@test.com", "password": "password"}).encode("utf-8")
req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})

try:
    with urllib.request.urlopen(req) as response:
        print("STATUS:", response.status)
        print("BODY:", response.read().decode("utf-8"))
        sys.exit(0)
except urllib.error.HTTPError as e:
    print("STATUS:", e.code)
    print("BODY:", e.read().decode("utf-8"))
    sys.exit(1)
