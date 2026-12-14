from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return "<h1>Online Voting App</h1><p>Voting web app is live.</p>"

@app.route("/api/health")
def health():
    return jsonify(status="ok")
