#!/usr/bin/env python3
from flask import Flask, send_from_directory, jsonify
from flask_cors import CORS
import os
import subprocess
import threading
import time

app = Flask(__name__, static_folder='client/dist')
CORS(app)

# Start the Node.js server in background
def start_node_server():
    time.sleep(2)  # Give Flask time to start
    try:
        subprocess.run(['node', 'server/index.js'], cwd='/home/ubuntu/truth_score_checker')
    except Exception as e:
        print(f"Error starting Node.js server: {e}")

# Start Node.js server in background thread
threading.Thread(target=start_node_server, daemon=True).start()

@app.route('/')
def serve_index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    try:
        return send_from_directory(app.static_folder, path)
    except:
        # For SPA routing, return index.html for unknown routes
        return send_from_directory(app.static_folder, 'index.html')

@app.route('/health')
def health_check():
    return jsonify({"status": "healthy", "service": "Truth Score Checker"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)
