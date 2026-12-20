# User Profile Card Generator

A beginner-friendly full-stack project using **Python, Flask, HTML, CSS, and JavaScript**. A user submits a name, short bio, and HTTPS image URL. The browser sends JSON to Flask; the server validates it and returns cleaned values; JavaScript builds a profile card from that response.

## Features

- `POST /profile` accepts JSON and returns the validated profile.
- Server-side validation requires all three fields, trims surrounding spaces, limits name to 60 characters, bio to 280 characters, and image URL to 500 characters.
- Image URLs must begin with `https://`.
- Invalid requests return HTTP `400` and field-specific JSON error messages.
- User text is rendered with `textContent`, never inserted as HTML. For example, `<b>hi</b>` appears literally as `<b>hi</b>`.
- The card is built from the server response without a page reload.
- Includes an API checker and screenshots.

## Requirements

- Python 3.10 or newer
- pip
- A modern browser

## Setup and run

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/jaganmanivasagam2008-ship-it/profile-card-generater)

Use the button to deploy the Flask app to your Render account. Approve the service creation in Render; it will provide the public `onrender.com` URL when the deployment is ready.

### Windows (PowerShell)

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```

### macOS / Linux

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python app.py
```

Open **http://127.0.0.1:5000** in your browser. Keep the terminal open while using the app.

## API example

```bash
curl -i -X POST http://127.0.0.1:5000/profile \
  -H "Content-Type: application/json" \
  -d '{"name":"Asha Verma","bio":"Final-year student","image_url":"https://example.com/avatar.png"}'
```

A valid request returns HTTP `200` and JSON with `name`, `bio`, and `image_url`. An invalid request returns HTTP `400`, for example:

```json
{"errors":{"name":"Name is required.","image_url":"Use an https:// address."}}
```

## Test the API

Start the server in one terminal, then open a second terminal in this project folder and run:

```bash
python check_profile.py
```

The checker sends valid and invalid cases from `test_inputs.json` and checks the response status and returned values. It also checks that a non-JSON body is rejected with status `400`.

## Manual browser checks

1. **Valid:** enter a name, a bio, and an image URL beginning with `https://`; create the card.
2. **Invalid:** leave a field blank or enter an `http://` image URL; confirm a clear error appears and no card is created from invalid data.
3. **Safe text:** set the bio to `<b>hi</b>`; the card must show the literal characters, not bold HTML.
4. **Server response:** use browser developer tools → Network → `POST /profile`; inspect the JSON response and confirm the card reflects it.

## Screenshots

- `screenshots/valid-submission.png` — example valid profile card.
- `screenshots/invalid-submission.png` — example validation errors.
- `screenshots/design-reference.png` — the original task's mockup reference.

The included valid/invalid screenshots are illustrative UI examples. After running the app locally, replace them with screenshots from your own browser session if your reviewer expects proof of a live run.

## Project structure

```text
User_Profile_Card_Generator/
├── app.py
├── requirements.txt
├── check_profile.py
├── test_inputs.json
├── api_contract.md
├── README.md
├── .gitignore
├── static/
│   ├── index.html
│   ├── app.js
│   └── style.css
└── screenshots/
    ├── valid-submission.png
    ├── invalid-submission.png
    └── design-reference.png
```

## GitHub submission

Create a **public** GitHub repository named `user-profile-card-generator`, then run these commands in the project folder (replace `YOUR_USERNAME`):

```bash
git init
git add .
git commit -m "Build user profile card generator"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/user-profile-card-generator.git
git push -u origin main
```

Do not claim the repository is published until the push succeeds and the public repository URL opens in a logged-out browser.
