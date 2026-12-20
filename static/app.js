async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => null);
    return { ok: response.ok, status: response.status, data };
  } catch (_error) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

const form = document.getElementById("profile-form");
const fields = ["name", "bio", "image_url"];
const cardArea = document.getElementById("card-area");
const message = document.getElementById("message");
const bioInput = document.getElementById("bio");
const createButton = document.getElementById("create");

bioInput.addEventListener("input", () => {
  document.getElementById("bio-count").textContent = `${bioInput.value.length} / 280`;
});

function clearErrors() {
  for (const field of fields) {
    const target = document.getElementById(`${field}-error`);
    target.textContent = "";
  }
  message.textContent = "";
  message.className = "";
}

function showErrors(errors) {
  for (const [field, text] of Object.entries(errors || {})) {
    const target = document.getElementById(`${field}-error`) || message;
    target.textContent = text;
    target.className = "error";
  }
}

function buildCard(profile) {
  const card = document.createElement("article");
  card.className = "card";
  const image = document.createElement("img");
  image.alt = profile.name;
  image.loading = "lazy";
  if (typeof profile.image_url === "string" && profile.image_url.startsWith("https://")) {
    image.src = profile.image_url;
  }
  image.addEventListener("error", () => {
    image.removeAttribute("src");
    image.classList.add("image-fallback");
    image.alt = "Profile image unavailable";
  });
  const heading = document.createElement("h2");
  heading.textContent = profile.name;
  const biography = document.createElement("p");
  biography.textContent = profile.bio;
  card.append(image, heading, biography);
  return card;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors();
  const body = Object.fromEntries(fields.map((field) => [field, document.getElementById(field).value]));
  createButton.disabled = true;
  createButton.textContent = "Creating…";
  const result = await api("POST", "/profile", body);
  createButton.disabled = false;
  createButton.textContent = "Create card";

  if (result.ok) {
    cardArea.replaceChildren(buildCard(result.data));
    message.textContent = "Profile card created successfully.";
    message.className = "success";
  } else if (result.status === 400 && result.data && result.data.errors) {
    showErrors(result.data.errors);
  } else {
    message.textContent = result.data?.error || "Something went wrong. Please try again.";
    message.className = "error";
  }
});
