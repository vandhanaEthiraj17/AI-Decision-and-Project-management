from pymongo import MongoClient
import sys

try:
    c = MongoClient('mongodb://localhost:27017', serverSelectionTimeoutMS=2000)
    c.server_info()
    print("Local Mongo is UP")
    sys.exit(0)
except Exception as e:
    print("Local Mongo is DOWN:", e)
    sys.exit(1)
