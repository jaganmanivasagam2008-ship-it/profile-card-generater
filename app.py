"""Flask backend for the User Profile Card Generator."""
import os
from flask import Flask, jsonify, request

MAX_NAME = 60
MAX_BIO = 280
MAX_URL = 500
app = Flask(__name__, static_folder="static", static_url_path="/static")

@app.get("/")
def home():
    return app.send_static_file("index.html")

def validate(data):
    """Return (clean_profile, errors); validation is enforced on the server."""
    if not isinstance(data, dict):
        return {}, {"form": "Send the profile as a JSON object."}
    errors, profile = {}, {}
    specs = {
        "name": (MAX_NAME, "Name", False),
        "bio": (MAX_BIO, "Bio", False),
        "image_url": (MAX_URL, "Image URL", True),
    }
    for field, (limit, label, is_url) in specs.items():
        value = data.get(field)
        if not isinstance(value, str):
            errors[field] = f"{label} is required."
            continue
        value = value.strip()
        if not value:
            errors[field] = f"{label} is required."
        elif len(value) > limit:
            errors[field] = f"{label} must be {limit} characters or fewer."
        elif is_url and not value.startswith("https://"):
            errors[field] = "Use an https:// address."
        else:
            profile[field] = value
    return profile, errors

@app.post("/profile")
def create_profile():
    profile, errors = validate(request.get_json(silent=True))
    if errors:
        return jsonify({"errors": errors}), 400
    # Return plain text; the browser must render it with textContent.
    return jsonify(profile), 200

if __name__ == "__main__":
    app.run(debug=False, host="127.0.0.1", port=int(os.environ.get("PORT", "5000")))
