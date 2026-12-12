// Browser metadata
const BROWSER_NAMES = {
  chrome: "Chrome",
  brave: "Brave",
  edge: "Edge",
  arc: "Arc",
  helium: "Helium",
};

// Real browser icons extracted as 16x16 PNGs (Chrome, Arc, Helium from local app bundles)
// Brave and Edge use simplified SVGs since they're not installed locally
const BROWSER_ICONS = {
  chrome: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAEKADAAQAAAABAAAAEAAAAAA0VXHyAAACaklEQVQ4Ea1STUhUURT+7n1v1EmHxonRlKmQhggRKWqhCwOJfsBoGbkwCXKjrSIKs00bsVXQohYaRBJBSWFR0K4f+pGYoEwhnIgUxp9MHU2nnPfu7bvPedMiqE0HvnfOO+983zn3nQv8L9NanyNGiO//wKip9fsKE+QSa0knK1Zu9NnLb4aszLu3lpQCRdu2q0jzsazc1+T4RPpuIUS3LzDCxGbMfZPjrUeC7vSUECRKKQkBFnpxYWVMRa5e/4FwRLF+gvkaX2DJKH9paix2pieFIfKxRva8iZljdRFFwv13M5CWpkCpbYg0/ezTk4C1/FVsNFUQCJ9ox0RDM0TQRbW8DTV2hlWm8QeJVI+NWNeqKZR8eHZlbDDQfziuoYHIqbO4FG3Bwd5VHLjs4kKiBbLqPCBtThEAZp/mG/sC+uPsZ+t1VIuRWBDjOw+h7/mKr+3Fo7KN/Wxowpl/ZfEjW1EzV6Vdx4VyFW7tLs2l/nSCZCPiTbEm8PsIO8qrHaU13lcUIjH3EG0N6/IKJt4kBnNkG1ZJres3zp+lrqzGSaSGbaU0eoZvorO+BAO1jV6f1OIdpMe6UVxgysmt6vjJwDuCv8Z5JsSea0dDM868NCK8XHl0xRbQWpYmRXGdUSXqhxbNBFxj1P8HKb6r+8d7lyJuSKmsA6WUh8qAi9byDD/bXH0FyY/NnTHdJ433BR7xBWEZUi/bB9IX955e3lpQ4WQXMjgZWeCZd2WtLR0ZUfeCncPmMhi7RyjvCAxKOHIP/X5iA/E3M/t9wPE76dO+gCGEiPUEbwqChIjH40gmkwzzZshm/BnCuyi/AB3cEqXUkECLAAAAAElFTkSuQmCC">',
  brave: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAEKADAAQAAAABAAAAEAAAAAA0VXHyAAAC+UlEQVQ4EW1TaUhUURT+3pvVcZssnEhKaDFUMEusGFoMCyGigrAi+1NUBkVE0EJBQRS00EZBCzQUBRbZjyglaftRCS1aKUhWtNrMOOM0zozj+OYtp3NfG0IHvnfvO/d83z333Hsk/DIrD1mMHIadITP+Z8TONCPxG6oIstbW1hYQ0SlGDyOdvH6Y+taUUqS+iiKr51BobhElTuznJdIZvQxfe3t7IXNtQsDNjtNGeoiSjcep/+Aq8k8D+csYJaDvBaAemQFQtH4ZDZw7REZqkCl0mbl5En/G8U9r/MiagvixS8hYWo7MFdthREOweCYBGkF73w15pAfJc0eRvNeB3E0r4T7TEJIkabrIYCILqJGNFRRakk9GIkpa4BNp/i9iF9O0b19J+/yR12IULMmn8Lxi4deYyzsARXo0RL0LXaS8um8Shp7eoujuFaS+f0Vq1xv6saGWUk03zTXl+SMKjJNJD/pFQYtE9SHZHZBcOVBam2Avr4bDu5hPLJtpQ5XhWl4HR/USEQrl7m1IWdmA02n+/xJgsrNqORInT0DOdiOzbg/U7jYYfQFmyNB6PsFRtQgDZw6if+9x5OxcDzl3hCnw975tpV5IuUCq5RJI15G1dh/Ut52mUPa2A5wRIXXtImQLP5TK2SZZfP4JFM+AJd8FKdMNyWaHEYuAkjEYA3EYP8L8Wqy8QR4sY6ywVcz8KyCusYir0y08/btqoLQ9gGN6DZzz6jhND6AS9HAvUo1XoDxs4frMQt6Nx6YAX+NkkYGopi481glTQYM6lCfN0D52cqrVsHvnQ3vXBaW5BRTnmNIKESpM8EhkUMgZPOPRo33pQnSLF6QkGRIyatZxEYHBy2fNEU47Rt15AWtxGYejjzOoFJMRLHCBYZr64TVFNs+g4CxQsNJCgRKZ/KNB4QVTKN3x8k+YGBuYO1II2Hw+31h2nGd8Z2gMSpzdQYFy7ofxoNj+rdxGoo/IYIQYVxnjBVccQZjoKtHO/ELgYPzx83SYiXMPa+effEenVQF1DCYAAAAASUVORK5CYII=">',
  edge: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAEKADAAQAAAABAAAAEAAAAAA0VXHyAAACXElEQVQ4EZWTT0gUURzHP29md93cNU1FQ7GF7N8p6iJ06BRlHkyWIrpFl+jQoaC7UqcOkV06VQTRrdNGh6AO4iWIwBS00FQSXdZWd4eZ3ZkdZ+b1ZtVVswh/8Jvfe/N+3+/vz/s9gRIp5aAydyzLagr3/5NkMllUPi+FEHdD8GPP85TZm2xghoSCFRTbjsiZXJlMrsiCW1ZHNp1xj3RbM/1tqT+TKwrTNKVKqXqQdQLuTZp8t1wClIrQOkhhkYj/5EhDiUeHL9EeXY+nSkbbTnlr3OJbwcUrV5BegKge62hCJ6oHFGSe+7nnlKRdg0U2V29zNuNf5zCWDISmQPjE4j6Np5qJJhzlVkHX1jBY4UNphIHkxSq0RvBiZJ5fiz564iBaREdIl4GUh71q8SVWRMYdvMDD8wWzlSVYr5oawVQW/EhCfQTSMbnSmOPp5V5c1+XG5/fM+AbumkNZZbEaMTcT3+qBH0TxfYmvag9mJ2lpWA8Ri8VINuXV/5wiWMV2DE4Hx3cTdCRU5JBAqbRtXo/OY5RcihWLiLFMl+pBqwtX684x0HG+RlC7xsxYlvSbApomqJv+hBYIUq31vBvso7OlnnK5jK7rrJguXe1b11gj8H2fvmfTfFwIiC7/IFZcVjMOQjXuZOoATfURDNPmzNH9PLzdX81gxxyE7K+upUh363jNhwg0NSIynAXBxFye0YlFerobeXCzt5Z+uNg1ymHXM2NLZKZMZmazNDh5Ui37SJ89wYWeY9UytjGo+5Vy6F+PyXEcGerfZAMzLEI25TCszPU9Pucn6jkP/QZs2oj/II7HYwAAAABJRU5ErkJggg==">',
  arc: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAEKADAAQAAAABAAAAEAAAAAA0VXHyAAACVElEQVQ4EX2TTWgTQRTH3+wm2SbNUmsDxdb6XUQxFqLxo9qLiicRPSkUb0qPHsSjIl7Fnj1UDwoeFYJelBbBgx8VlWKxBptWJWhtwdbUmOwmO/7/624IIn3w472dmfef92Zmlfw1Ay4awHgl8zDpBngRBEprnYQ/ATYCCiigAS2M6Wl1MAvuK6VKHLQgcBp+K/if/SsQrslD4G5YOpPDFkLfLuXKRYz3gxhgtcQM/Bb4KAVInB9NxKVQPCvnr5oyfGsA4zuDuW74riBOwBtMpjGZ6nYQr9O5R6ZorfRkXkl+llVk5PHoKXnxchDx+mCdn4TY99bY+K/B4lw5emaXlNQ7JMLQp8iDsYQcG9gnH/KG2LaWvXvWYuo757krjRUcuXBtJvJtoSqpbME+Wtdidqa0nl9QtbeTyk2oCGuWzZt4jV+An9vcwseTh9u152k5/rBTLi32Sa73kCraHbpSWpbi6DMldlLLgf45JJcBN/UPkJ5q85eHuie2p6pCkeFCj5y748mVTxuU6zjS5ZlSz+x28SrGsTa8iUYLFFCeI6mZ3BOd6V2jVvelRceTeql1B3KmJb74QxlvpiKS3taKtQ7Xg4YAW4mUy15LzDKlp0PJvdvZaYwtA1fex9L6+oglVjR8VCyfZ+GrJPESbyBeBeJOxcvGLOM3ZibwzWfLJ53QS6WDqs2eQvwZ1MBP3NAQd+aP8RqwjVqsxXiF5EnE/g7w3LWK5KfwXwFzWAFzXCaxn5uAC/eDNuC3BN9sFGQ1bOs5GAGOfxAIQlUqM17JKNT4nf8AUEO1P6yKUXEAAAAASUVORK5CYII=">',
  helium: '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAEKADAAQAAAABAAAAEAAAAAA0VXHyAAACZklEQVQ4Ea1TS2gTURQ983vzZpImbdWAi1Ja/KRaKGZRkK5E8ANiK1RcaRB3JUJRcNeNOzeKKLpwIyiF7iIISq2IQivdNKmIQa1aW2naNOqiqclkZt54Z9KWSOtKHzze3Ms555177xvgH5dUz/c8T6G4mTavz9d9VyRJWq6LsSFA5N09/SO3vn7OJBy7qlMM23YhhAdZluAKAQHZ0szWqd6xyxfvx6SPvlAgQGC1p3/46fTUxGEh7CDpE9tad8AXmp0vQpHl4GJJ1sAb2p4Xs5eOQpJcdc3OtqX8bIIxTrdqAYlpMu5dvwCr6qIveSdwQvahMxWS+JnwgO10+9K6AGeqoWpaGL3H4lBVBSOPMlgpOShXHHgwcPZ0AqVfVTx7+QEaN3xe0Kd1AWgsQtvFiSMHcOr4XnTGW1D4XgkcXBvqw0CyG8Ppd3gxsQCTh9aMAxsCnIcRDnu4emMcj8e+4MzJ/Yjvag7Kyc38QHLwCTJv84RpBDeMzQIaC0MnUyZXoOs6qrbAatmFJwDLEmBMh2lGaA4uTGMLByrVz5iE1Pl96O6KIT06h8Vlh0oQsB0PVwYO4tVkHncf5MhBw2YHOm+AoHf0OrOCyWyJ9jJSyT00aBcP058wt2AH/TDIhbGFgKXzJkeiluRmbOo60BhtojEzKIpAJNKIN+8tiqlEMwozFHUIYvk21ptYbGlvyy7OFw459qqfD5o3Ol4JTs6jRK49Wo2F0NEZyxKk6ONq2RqhY/Ambhe+rXY5dlkP8GTFPxWlBmPMtNrjxvTQOaRIMPeHgB/Qkunp7qTzrz8TSeZJlGbzn9Zv2UjoE//Rtr4AAAAASUVORK5CYII=">',
};

const BROWSER_ORDER = ["chrome", "brave", "edge", "arc", "helium"];

const CHEVRON_SVG = '<svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';

// Safe SVG parser — all SVG strings above are hardcoded constants, never user input.
function parseSvg(svgString) {
  const wrapper = document.createElement("div");
  wrapper.insertAdjacentHTML("afterbegin", svgString);
  return wrapper.firstElementChild;
}

// A profile's browser is free text. Names we ship an icon for resolve to
// a known id; anything else keeps the typed name and gets a generated
// letter icon, so every Chromium browser works without new artwork.
const BROWSER_ALIASES = {
  "google chrome": "chrome",
  "brave browser": "brave",
  "microsoft edge": "edge",
};

function resolveBrowser(value) {
  const typed = (value || "").trim();
  const lower = typed.toLowerCase();
  const id = BROWSER_NAMES[lower] ? lower : BROWSER_ALIASES[lower] || null;
  return id ? { id, name: BROWSER_NAMES[id] } : { id: null, name: typed };
}

function monogram(name) {
  let hash = 0;
  for (const ch of name.toLowerCase()) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
  const el = document.createElement("span");
  el.className = "browser-monogram";
  el.textContent = [...name][0].toUpperCase();
  el.style.background = `hsl(${hash % 360} 55% 42%)`;
  return el;
}

// Helpers
function profileKey(browser, directory) {
  return `${browser}:${directory}`;
}

function parseProfileKey(key) {
  const idx = key.indexOf(":");
  if (idx === -1) return { browser: "", directory: key };
  return { browser: key.slice(0, idx), directory: key.slice(idx + 1) };
}

function browserIcon(browser) {
  const span = document.createElement("span");
  span.className = "browser-icon";
  const { id, name } = resolveBrowser(browser);
  if (name) span.title = name;
  const markup = BROWSER_ICONS[id];
  if (markup) {
    const wrapper = document.createElement("div");
    wrapper.insertAdjacentHTML("afterbegin", markup);
    span.appendChild(wrapper.firstElementChild);
  } else if (name) {
    span.appendChild(monogram(name));
  }
  return span;
}

function profileLabel(browser, profileName) {
  return `${resolveBrowser(browser).name} \u2013 ${profileName}`;
}

async function detectBrowser() {
  // Try userAgentData brands first (works for Brave, Edge)
  // Any brand other than the generic Chromium/Chrome ones (and the
  // "Not A Brand" filler) is the browser naming itself: Brave, Edge,
  // Opera, and so on.
  const brands = navigator.userAgentData?.brands || [];
  for (const { brand } of brands) {
    if (/not.*brand/i.test(brand) || brand === "Chromium" || brand === "Google Chrome") continue;
    return resolveBrowser(brand).id || brand;
  }

  // For browsers that don't identify in UA (Helium, Arc),
  // ask the native host which browser we're in
  try {
    const response = await chrome.runtime.sendMessage({ action: "detect_browser" });
    if (response?.browser) return response.browser;
  } catch {
    // Native host not available (paid-only user) — fall through
  }

  const ua = navigator.userAgent;
  if (ua.includes("Arc")) return "arc";
  if (ua.includes("Helium")) return "helium";
  return "chrome";
}

// Custom profile select component
class ProfileSelect {
  constructor(container, variant = "form") {
    this.container = container;
    this.variant = variant;
    this.value = null;
    this.onChange = null;
    this._profiles = [];
    this._build();
  }

  _build() {
    this.container.classList.add("profile-select", `profile-select--${this.variant}`);

    this.trigger = document.createElement("button");
    this.trigger.type = "button";
    this.trigger.className = "profile-select-trigger";

    this._triggerIcon = document.createElement("span");
    this._triggerIcon.className = "browser-icon";

    this._triggerText = document.createElement("span");
    this._triggerText.className = "profile-select-text";
    this._triggerText.textContent = "Select profile";

    this._chevron = document.createElement("span");
    this._chevron.className = "profile-select-chevron";
    this._chevron.appendChild(parseSvg(CHEVRON_SVG));

    this.trigger.append(this._triggerIcon, this._triggerText, this._chevron);

    this.dropdown = document.createElement("div");
    this.dropdown.className = "profile-select-dropdown";

    this.container.append(this.trigger, this.dropdown);

    this.trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      this.container.classList.toggle("open");
    });

    document.addEventListener("click", () => {
      this.container.classList.remove("open");
    });

    this.dropdown.addEventListener("click", (e) => e.stopPropagation());
  }

  populateFree(profiles, selectedValue) {
    this._prependBrowser = true;
    this._profiles = profiles;
    this.dropdown.replaceChildren();

    const grouped = new Map();
    for (const id of BROWSER_ORDER) {
      const items = profiles.filter((p) => p.browser === id);
      if (items.length > 0) grouped.set(id, items);
    }

    for (const [browserId, items] of grouped) {
      const label = document.createElement("div");
      label.className = "profile-select-group-label";
      label.textContent = BROWSER_NAMES[browserId] || browserId;
      this.dropdown.appendChild(label);

      for (const p of items) {
        const val = profileKey(p.browser, p.directory);
        const opt = document.createElement("button");
        opt.type = "button";
        opt.className = "profile-select-option";
        if (val === selectedValue) opt.classList.add("selected");
        opt.dataset.value = val;
        opt.append(browserIcon(p.browser), document.createTextNode(p.name));
        opt.addEventListener("click", () => {
          this._select(val, { browser: p.browser, name: p.name });
          this.container.classList.remove("open");
        });
        this.dropdown.appendChild(opt);
      }
    }

    if (selectedValue) {
      const match = profiles.find((p) => profileKey(p.browser, p.directory) === selectedValue);
      if (match) this._select(selectedValue, { browser: match.browser, name: match.name }, true);
    }
  }

  populatePaid(profiles, selectedValue) {
    this._prependBrowser = false;
    this._profiles = profiles;
    this.dropdown.replaceChildren();

    for (const p of profiles) {
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "profile-select-option";
      if (p.id === selectedValue) opt.classList.add("selected");
      opt.dataset.value = p.id;
      if (p.browser) opt.append(browserIcon(p.browser));
      opt.appendChild(document.createTextNode(p.name));
      opt.addEventListener("click", () => {
        this._select(p.id, { browser: p.browser, name: p.name });
        this.container.classList.remove("open");
      });
      this.dropdown.appendChild(opt);
    }

    if (selectedValue) {
      const match = profiles.find((p) => p.id === selectedValue);
      if (match) this._select(selectedValue, { browser: match.browser, name: match.name }, true);
    }
  }

  _select(value, profile, silent) {
    this.value = value;

    const newIcon = profile.browser ? browserIcon(profile.browser) : document.createElement("span");
    newIcon.classList.add("browser-icon");
    this._triggerIcon.replaceWith(newIcon);
    this._triggerIcon = newIcon;

    this._triggerText.textContent = this._prependBrowser && profile.browser
      ? profileLabel(profile.browser, profile.name)
      : profile.name;

    for (const opt of this.dropdown.querySelectorAll(".profile-select-option")) {
      opt.classList.toggle("selected", opt.dataset.value === value);
    }

    if (!silent && this.onChange) this.onChange(value);
  }
}

function showProfilePicker(profilesList, currentId) {
  existingProfilesForPicker = profilesList;
  const pickList = document.getElementById("pick-profile-list");
  pickList.replaceChildren();
  for (const p of profilesList) {
    const row = document.createElement("div");
    row.className = "pick-profile-row";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-pick-profile";
    if (p.id === currentId) btn.classList.add("btn-pick-profile--active");
    if (p.browser) btn.appendChild(browserIcon(p.browser));
    btn.appendChild(document.createTextNode(p.name));
    btn.addEventListener("click", async () => {
      await chrome.storage.local.set({ paidProfileId: p.id });
      await chrome.runtime.sendMessage({ action: "reconnect_relay" });
      init();
    });

    let editing = false;
    let editInput = null;

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-edit-profile";
    editBtn.textContent = "edit";
    editBtn.addEventListener("click", async (e) => {
      e.stopPropagation();

      if (!editing) {
        // Switch to edit mode
        editing = true;
        editInput = document.createElement("input");
        editInput.type = "text";
        editInput.className = "btn-pick-profile edit-profile-input";
        editInput.value = p.name;
        btn.replaceWith(editInput);
        editInput.focus();
        editInput.select();
        editBtn.textContent = "save";

        editInput.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") editBtn.click();
          if (ev.key === "Escape") init();
        });
      } else {
        // Save
        const newName = editInput.value.trim();
        if (!newName || newName === p.name) { init(); return; }
        const result = await chrome.runtime.sendMessage({
          action: "rename_profile",
          profileId: p.id,
          name: newName,
        });
        if (result?.error) { showStatus(result.error); return; }
        location.reload();
      }
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-edit-profile btn-delete-profile";
    deleteBtn.textContent = "delete";
    let confirmTimer = null;
    deleteBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      // Deleting also removes every rule that points here — ask twice.
      if (!confirmTimer) {
        deleteBtn.textContent = "confirm";
        deleteBtn.classList.add("btn-delete-profile--confirm");
        confirmTimer = setTimeout(() => {
          confirmTimer = null;
          deleteBtn.textContent = "delete";
          deleteBtn.classList.remove("btn-delete-profile--confirm");
        }, 3000);
        return;
      }
      clearTimeout(confirmTimer);
      const result = await chrome.runtime.sendMessage({
        action: "delete_profile",
        profileId: p.id,
      });
      if (result?.error) { showStatus(result.error); return; }
      // If we deleted the active profile, clear it
      if (p.id === currentId) {
        await chrome.storage.local.remove(["paidProfileId"]);
      }
      init();
    });

    row.appendChild(btn);
    row.appendChild(editBtn);
    row.appendChild(deleteBtn);
    pickList.appendChild(row);
  }
  document.getElementById("pick-profile-screen").hidden = false;
}

function setModeBadge(mode) {
  const badge = document.getElementById("mode-badge");
  if (mode === "paid") {
    badge.textContent = "cloud";
    badge.className = "mode-badge mode-badge--cloud";
    badge.hidden = false;
  } else if (mode === "local") {
    badge.textContent = "local";
    badge.className = "mode-badge mode-badge--local";
    badge.hidden = false;
  } else {
    badge.hidden = true;
  }
}

// ── DOM refs ──

const setupScreen = document.getElementById("setup-screen");
const registerScreen = document.getElementById("register-screen");
const mainUI = document.getElementById("main-ui");
const profileBar = document.getElementById("profile-bar");
const rulesList = document.getElementById("rules-list");
const addRuleBtn = document.getElementById("add-rule-btn");
const statusMessage = document.getElementById("status-message");
const newTypeSelect = document.getElementById("new-type");
const domainFields = document.getElementById("domain-fields");
const keywordFields = document.getElementById("keyword-fields");
const newDomainInput = document.getElementById("new-domain");
const newSubdomainsCheckbox = document.getElementById("new-subdomains");
const newKeywordInput = document.getElementById("new-keyword");
const showFormBtn = document.getElementById("show-form-btn");
const addRuleForm = document.getElementById("add-rule-form");

let profiles = [];
let currentMode = "free";

// Mirrors FREE_RULES_LIMIT on the server, which is the real enforcement
// (it answers "upgrade_required"); this only skips a pointless form.
const FREE_RULES_LIMIT = 2;

// Opened as a tab on first install — same page, roomier layout.
const isWelcomeTab = new URLSearchParams(location.search).has("welcome");
if (isWelcomeTab) document.documentElement.classList.add("welcome");

const STORE_URL =
  "https://chromewebstore.google.com/detail/autopilot/cojhoeoiabkniahpnhobifbgpicfabpg?utm_source=extension";

const secondBrowserCard = document.getElementById("second-browser-card");
const useExistingLink = document.getElementById("use-existing-link");

// Profiles already on the account when this browser has none selected —
// offered behind "Use an existing profile" on the register screen.
let existingProfilesForPicker = [];

// Routing needs somewhere to send links. Until a second profile exists,
// show how to add one instead of letting the user create a rule that
// can never fire.
function updateSecondBrowserGate() {
  const needsSecond = profiles.length < 2;
  secondBrowserCard.hidden = !needsSecond;
  if (needsSecond) {
    document.getElementById("second-browser-sub").textContent =
      currentMode === "paid"
        ? "Open this link there, install, and sign in."
        : "Open this link there and install.";
    addRuleForm.hidden = true;
    showFormBtn.hidden = true;
  } else if (addRuleForm.hidden) {
    showFormBtn.hidden = false;
  }
}

// Register is the default for a browser with no profile; picking an
// existing one (reinstall) is the secondary path.
function showRegisterScreen(existing = []) {
  existingProfilesForPicker = existing;
  useExistingLink.hidden = existing.length === 0;
  registerScreen.hidden = false;
  detectBrowser().then((detected) => {
    // Don't overwrite something the user already typed.
    if (!browserInput.value) browserInput.value = resolveBrowser(detected).name;
    updateBrowserPreview();
  });
}

const browserInput = document.getElementById("profile-browser-input");

function updateBrowserPreview() {
  document.getElementById("profile-browser-preview")
    .replaceChildren(browserIcon(browserInput.value));
}
browserInput.addEventListener("input", updateBrowserPreview);

const POPUP_CACHE_KEY_RULES = "popupCachedRules";
const POPUP_CACHE_KEY_PROFILES = "popupCachedProfiles";

let _lastRenderedRules = [];

async function readPopupCache() {
  const data = await chrome.storage.local.get([
    POPUP_CACHE_KEY_RULES,
    POPUP_CACHE_KEY_PROFILES,
  ]);
  return {
    rules: data[POPUP_CACHE_KEY_RULES] || null,
    profiles: data[POPUP_CACHE_KEY_PROFILES] || null,
  };
}

async function writePopupCache(next) {
  const patch = {};
  if (next.rules !== undefined) patch[POPUP_CACHE_KEY_RULES] = next.rules;
  if (next.profiles !== undefined) patch[POPUP_CACHE_KEY_PROFILES] = next.profiles;
  await chrome.storage.local.set(patch);
}

async function refreshPopupCacheAndRepaint(paidProfileId) {
  try {
    const [profilesRes, rulesRes] = await Promise.all([
      chrome.runtime.sendMessage({ action: "list_profiles" }),
      loadRules(),
    ]);
    if (profilesRes?.error) return;

    const freshProfiles = profilesRes.profiles || [];
    const freshRules = rulesRes || [];
    await writePopupCache({ profiles: freshProfiles, rules: freshRules });

    // Only repaint if the popup is still open AND the data actually changed.
    // (mainUI hidden means we never made it to the rules view — nothing to do.)
    if (mainUI.hidden) return;

    const profilesChanged = !shallowEqualProfiles(profiles, freshProfiles);
    const rulesChanged = !shallowEqualRules(_lastRenderedRules, freshRules);

    if (profilesChanged) {
      profiles = freshProfiles;
      const keep = profiles.some((p) => p.id === newProfileSelect.value)
        ? newProfileSelect.value
        : profiles.find((p) => p.id !== paidProfileId)?.id;
      newProfileSelect.populatePaid(profiles, keep);
      updateSecondBrowserGate();
      // If our own profile got renamed on another device, update the label.
      const myProfile = profiles.find((p) => p.id === paidProfileId);
      if (myProfile) currentProfileSelect._triggerText.textContent = myProfile.name;
    }
    if (profilesChanged || rulesChanged) {
      renderRules(freshRules);
    }
  } catch {
    // Network blip — keep showing cached data, try again next popup open.
  }
}

function shallowEqualProfiles(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i].id !== b[i].id || a[i].name !== b[i].name || a[i].browser !== b[i].browser) return false;
  }
  return true;
}

function shallowEqualRules(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (
      a[i].id !== b[i].id ||
      a[i].type !== b[i].type ||
      a[i].domain !== b[i].domain ||
      a[i].keyword !== b[i].keyword ||
      a[i].target_profile_id !== b[i].target_profile_id ||
      (a[i].include_subdomains ?? a[i].includeSubdomains) !==
        (b[i].include_subdomains ?? b[i].includeSubdomains)
    ) {
      return false;
    }
  }
  return true;
}

// Custom dropdowns
const currentProfileSelect = new ProfileSelect(
  document.getElementById("current-profile-select"),
  "inline"
);
const newProfileSelect = new ProfileSelect(
  document.getElementById("new-profile-select"),
  "form"
);

// ── Events ──

function setupCopyButton(btnId, codeEl) {
  document.getElementById(btnId).addEventListener("click", async () => {
    const code = typeof codeEl === "string"
      ? document.getElementById(codeEl).textContent
      : codeEl().textContent;
    await navigator.clipboard.writeText(code);
    const btn = document.getElementById(btnId);
    const originalNodes = Array.from(btn.childNodes).map((n) => n.cloneNode(true));
    btn.textContent = "\u2713";
    setTimeout(() => { btn.replaceChildren(...originalNodes); }, 1500);
  });
}

setupCopyButton("copy-cmd-btn", "install-command");
setupCopyButton("copy-update-btn", () => document.querySelector("#update-banner code"));

document.getElementById("copy-link-btn").addEventListener("click", async (e) => {
  await navigator.clipboard.writeText(STORE_URL);
  const btn = e.currentTarget;
  btn.textContent = "Copied";
  setTimeout(() => { btn.textContent = "Copy link"; }, 1500);
});

useExistingLink.addEventListener("click", (e) => {
  e.preventDefault();
  registerScreen.hidden = true;
  showProfilePicker(existingProfilesForPicker);
});

document.getElementById("sign-in-btn").addEventListener("click", async () => {
  const btn = document.getElementById("sign-in-btn");
  const originalHTML = btn.innerHTML;
  btn.disabled = true;
  btn.textContent = "Signing in...";
  try {
    await chrome.runtime.sendMessage({ action: "sign_in" });
    // In a tab the page outlives the auth tab — if the user comes back
    // without finishing, give them the button back.
    window.addEventListener("focus", () => {
      btn.disabled = false;
      btn.innerHTML = originalHTML;
    }, { once: true });
    init();
  } catch (err) {
    showStatus("Sign in failed", true);
    btn.disabled = false;
    btn.innerHTML = originalHTML;
  }
});

document.getElementById("local-mode-link").addEventListener("click", async (e) => {
  e.preventDefault();
  await chrome.storage.local.set({ mode: "local" });
  location.reload();
});

document.getElementById("back-to-signin").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("local-setup-screen").hidden = true;
  document.getElementById("setup-screen").hidden = false;
});

document.getElementById("installed-btn").addEventListener("click", () => {
  init();
});

document.getElementById("subscribe-monthly-btn").addEventListener("click", () => {
  chrome.runtime.sendMessage({ action: "checkout", plan: "monthly" });
});

document.getElementById("subscribe-annual-btn").addEventListener("click", () => {
  chrome.runtime.sendMessage({ action: "checkout", plan: "annual" });
});

document.getElementById("subscribe-lifetime-btn").addEventListener("click", () => {
  chrome.runtime.sendMessage({ action: "checkout", plan: "lifetime" });
});

document.getElementById("upgrade-back-link").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("upgrade-screen").hidden = true;
  mainUI.hidden = false;
});

document.getElementById("billing-link").addEventListener("click", (e) => {
  e.preventDefault();
  chrome.runtime.sendMessage({ action: "billing" });
});

document.getElementById("sign-out-link").addEventListener("click", async (e) => {
  e.preventDefault();
  await chrome.runtime.sendMessage({ action: "sign_out" });
  showStatus("Switch mode in your other browsers too.");
  init();
});

document.getElementById("switch-mode-link").addEventListener("click", async (e) => {
  e.preventDefault();
  await chrome.storage.local.remove(["mode", "currentProfile", "authToken", "user", "paidProfileId"]);
  showStatus("Switch mode in your other browsers too.");
  init();
});


document.getElementById("new-profile-btn").addEventListener("click", () => {
  document.getElementById("pick-profile-screen").hidden = true;
  showRegisterScreen(existingProfilesForPicker);
});

document.getElementById("register-btn").addEventListener("click", async () => {
  const name = document.getElementById("profile-name-input").value.trim();
  if (!name) { showStatus("Enter a name", true); return; }

  // Check if this name is already used by another profile
  const existing = await chrome.runtime.sendMessage({ action: "list_profiles" });
  // Known browsers are stored by id, anything else as typed.
  const typed = resolveBrowser(browserInput.value);
  const browser = typed.id || typed.name;
  if (existing.profiles?.some((p) => p.name === name && p.browser === browser)) {
    showStatus("That name is taken. Pick another, or use the existing profile.", true);
    return;
  }

  const response = await chrome.runtime.sendMessage({
    action: "register_profile",
    name,
    browser,
  });

  if (response.error) {
    showStatus(response.error);
    return;
  }

  location.reload();
});

showFormBtn.addEventListener("click", async () => {
  if (currentMode === "paid") {
    const subRes = await chrome.runtime.sendMessage({ action: "check_subscription" });
    if (!subRes.active) {
      const rules = await loadRules();
      if (rules.length >= FREE_RULES_LIMIT) {
        mainUI.hidden = true;
        document.getElementById("upgrade-screen").hidden = false;
        return;
      }
    }
  }
  showFormBtn.hidden = true;
  addRuleForm.hidden = false;
});

newTypeSelect.addEventListener("change", () => {
  const isKeyword = newTypeSelect.value === "keyword";
  domainFields.hidden = isKeyword;
  keywordFields.hidden = !isKeyword;
});

function showStatus(msg, isError = false) {
  statusMessage.textContent = msg;
  statusMessage.classList.toggle("status-error", isError);
  setTimeout(() => { statusMessage.textContent = ""; statusMessage.classList.remove("status-error"); }, 4000);
}

// ── Rules ──

async function loadRules() {
  const response = await chrome.runtime.sendMessage({ action: "get_rules" });
  return response.rules || [];
}

async function saveRules(rules) {
  await chrome.runtime.sendMessage({ action: "save_rules", rules });
}

function describeRule(rule) {
  if (rule.type === "keyword") {
    return { type: "contains", value: rule.keyword };
  }
  const d = rule.domain || "";
  const sub = rule.includeSubdomains ?? rule.include_subdomains;
  const value = sub ? "*." + d : d;
  return { type: "domain", value };
}

function renderRules(rules) {
  _lastRenderedRules = rules;
  rulesList.replaceChildren();

  if (rules.length === 0) {
    // The second-browser card is the empty state until routing is possible.
    if (profiles.length < 2) return;
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No rules configured";
    rulesList.appendChild(empty);
    return;
  }

  rules.forEach((rule, index) => {
    const card = document.createElement("div");
    card.className = "rule-card";

    const { type, value } = describeRule(rule);

    let displayName;
    let displayBrowser = null;
    if (currentMode === "paid") {
      const profile = profiles.find((p) => p.id === rule.target_profile_id);
      displayName = profile ? profile.name : "Unknown";
      displayBrowser = profile?.browser;
    } else {
      const profile = profiles.find(
        (p) => p.browser === rule.browser && p.directory === rule.profileDirectory
      );
      displayName = profile
        ? profileLabel(rule.browser, profile.name)
        : rule.profileDirectory;
      displayBrowser = rule.browser;
    }

    const matchDiv = document.createElement("div");
    matchDiv.className = "rule-match";

    const badge = document.createElement("span");
    badge.className = "rule-type-badge";
    badge.textContent = type;

    const valueSpan = document.createElement("span");
    valueSpan.className = "rule-value";
    valueSpan.textContent = value;

    matchDiv.append(badge, valueSpan);

    const profileSpan = document.createElement("span");
    profileSpan.className = "rule-profile";
    if (displayBrowser) profileSpan.appendChild(browserIcon(displayBrowser));
    profileSpan.appendChild(document.createTextNode(displayName));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "rule-delete";
    deleteBtn.textContent = "\u00d7";
    deleteBtn.addEventListener("click", async () => {
      if (currentMode === "paid") {
        const result = await chrome.runtime.sendMessage({ action: "delete_rule_paid", ruleId: rule.id });
        if (result?.error) { showStatus(result.error); return; }
      } else {
        const currentRules = await loadRules();
        currentRules.splice(index, 1);
        await saveRules(currentRules);
      }
      const fresh = await loadRules();
      renderRules(fresh);
      if (currentMode === "paid") await writePopupCache({ rules: fresh });
      showStatus("Rule removed");
    });

    card.append(matchDiv, profileSpan, deleteBtn);
    rulesList.appendChild(card);
  });
}

// ── Add rule ──

addRuleBtn.addEventListener("click", async () => {
  const type = newTypeSelect.value;
  const profileValue = newProfileSelect.value;

  if (!profileValue) { showStatus("Select a profile", true); return; }

  if (currentMode === "paid") {
    let rule;
    if (type === "domain") {
      let domain = newDomainInput.value.trim();
      if (!domain) { showStatus("Enter a domain", true); return; }
      domain = domain.replace(/^https?:\/\//, "").replace(/\/.*$/, "").toLowerCase();
      rule = { type: "domain", domain, includeSubdomains: newSubdomainsCheckbox.checked, targetProfileId: profileValue };
    } else {
      const keyword = newKeywordInput.value.trim();
      if (!keyword) { showStatus("Enter a keyword", true); return; }
      rule = { type: "keyword", keyword: keyword.toLowerCase(), targetProfileId: profileValue };
    }
    const result = await chrome.runtime.sendMessage({ action: "add_rule_paid", rule });
    if (result?.error === "upgrade_required") {
      mainUI.hidden = true;
      document.getElementById("upgrade-screen").hidden = false;
      return;
    }
    if (result?.error) {
      showStatus(result.error, true);
      return;
    }
  } else {
    const { browser, directory: profileDirectory } = parseProfileKey(profileValue);
    let rule;
    if (type === "domain") {
      let domain = newDomainInput.value.trim();
      if (!domain) { showStatus("Enter a domain"); return; }
      domain = domain.replace(/^https?:\/\//, "").replace(/\/.*$/, "").toLowerCase();
      rule = { type: "domain", domain, includeSubdomains: newSubdomainsCheckbox.checked, browser, profileDirectory };
    } else {
      const keyword = newKeywordInput.value.trim();
      if (!keyword) { showStatus("Enter a keyword"); return; }
      rule = { type: "keyword", keyword: keyword.toLowerCase(), browser, profileDirectory };
    }
    const rules = await loadRules();
    rules.push(rule);
    await saveRules(rules);
  }

  const fresh = await loadRules();
  renderRules(fresh);
  if (currentMode === "paid") await writePopupCache({ rules: fresh });
  newDomainInput.value = "";
  newKeywordInput.value = "";
  addRuleForm.hidden = true;
  showFormBtn.hidden = false;
  showStatus("Rule added");
});

// ── Profile change (free mode) ──

currentProfileSelect.onChange = async (value) => {
  await chrome.storage.local.set({ currentProfile: value });
  showStatus("Profile saved");
};

// ── Init ──

async function init() {
  // Hide all screens and footer links
  setupScreen.hidden = true;
  document.getElementById("local-setup-screen").hidden = true;
  document.getElementById("upgrade-screen").hidden = true;
  document.getElementById("pick-profile-screen").hidden = true;
  document.getElementById("update-banner").hidden = true;
  document.getElementById("billing-link").hidden = true;
  document.getElementById("sign-out-link").hidden = true;
  document.getElementById("switch-mode-link").hidden = true;
  document.getElementById("donate-link").hidden = false;
  document.getElementById("donate-link").style.marginLeft = "auto";
  registerScreen.hidden = true;
  mainUI.hidden = true;

  // "What's new" link — show once per version
  const currentVersion = chrome.runtime.getManifest().version;
  const { lastSeenVersion } = await chrome.storage.local.get("lastSeenVersion");
  const whatsNewLink = document.getElementById("whats-new-link");
  if (lastSeenVersion !== currentVersion) {
    whatsNewLink.hidden = false;
    whatsNewLink.addEventListener("click", () => {
      chrome.storage.local.set({ lastSeenVersion: currentVersion });
    });
  }

  const modeInfo = await chrome.runtime.sendMessage({ action: "get_mode" });
  currentMode = modeInfo.mode;

  setModeBadge(currentMode);

  if (currentMode === "paid") {
    // Always show sign out when in paid mode
    document.getElementById("sign-out-link").hidden = false;

    // Show billing link for subscribers, hide donate
    const subRes = await chrome.runtime.sendMessage({ action: "check_subscription" });
    const isLifetime = subRes.subscription?.plan === "lifetime";
    if (subRes.active) {
      document.getElementById("donate-link").hidden = true;
      if (!isLifetime) document.getElementById("billing-link").hidden = false;
    }

    // Check if profile is registered
    if (!modeInfo.paidProfileId) {
      const existing = await chrome.runtime.sendMessage({ action: "list_profiles" });
      const existingProfiles = existing.profiles || [];

      showRegisterScreen(existingProfiles);
      return;
    }

    // Render from cache instantly (if we have it), then refresh in background.
    // Falls back to a blocking fetch only on first use / after signOut clear.
    const cache = await readPopupCache();
    const haveCache = Array.isArray(cache.profiles) && Array.isArray(cache.rules);

    let profilesRes;
    let rulesRes;

    if (haveCache) {
      profilesRes = { profiles: cache.profiles };
      rulesRes = cache.rules;
      // Fire-and-forget network refresh; UI will repaint if data changed.
      refreshPopupCacheAndRepaint(modeInfo.paidProfileId);
    } else {
      [profilesRes, rulesRes] = await Promise.all([
        chrome.runtime.sendMessage({ action: "list_profiles" }),
        loadRules(),
      ]);

      if (profilesRes.error) {
        setupScreen.hidden = false;
        return;
      }
      await writePopupCache({
        profiles: profilesRes.profiles || [],
        rules: rulesRes || [],
      });
    }

    profiles = profilesRes.profiles || [];
    mainUI.hidden = false;

    const myProfile = profiles.find((p) => p.id === modeInfo.paidProfileId);
    if (!myProfile) {
      // If cache was stale, a background refresh may fix this — but in the
      // common path the stored profile really is gone, so re-pick.
      await chrome.storage.local.remove(["paidProfileId"]);
      modeInfo.paidProfileId = null;
      mainUI.hidden = true;
      if (profiles.length > 0) {
        existingProfilesForPicker = profiles;
        showProfilePicker(profiles);
      } else {
        showRegisterScreen();
      }
      return;
    }
    if (myProfile) {
      if (myProfile.browser) {
        const icon = browserIcon(myProfile.browser);
        currentProfileSelect._triggerIcon.replaceWith(icon);
        currentProfileSelect._triggerIcon = icon;
      }
      currentProfileSelect._triggerText.textContent = myProfile.name;
      const newTrigger = currentProfileSelect.trigger.cloneNode(true);
      currentProfileSelect.trigger.replaceWith(newTrigger);
      currentProfileSelect.trigger = newTrigger;
      newTrigger.disabled = false;
      newTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        mainUI.hidden = true;
        showProfilePicker(profiles, modeInfo.paidProfileId);
      });
    }

    document.getElementById("sign-out-link").hidden = false;
    // Default the target to the other browser — the common case.
    newProfileSelect.populatePaid(
      profiles,
      profiles.find((p) => p.id !== modeInfo.paidProfileId)?.id
    );
    updateSecondBrowserGate();
    renderRules(rulesRes);
  } else if (currentMode === "local") {
    // Local mode: check native host
    const hostCheck = await chrome.runtime.sendMessage({ action: "check_native_host" });

    if (!hostCheck.installed) {
      document.getElementById("local-setup-screen").hidden = false;
      return;
    }

    const response = await chrome.runtime.sendMessage({ action: "list_profiles" });
    if (response.error) {
      document.getElementById("local-setup-screen").hidden = false;
      return;
    }

    profiles = (response.profiles || []).filter((p) => p.hasExtension);
    const callingBrowser = response.callingBrowser;

    const config = await chrome.storage.local.get("currentProfile");
    let currentProfile = config.currentProfile || "";

    if (!currentProfile && callingBrowser) {
      const candidates = profiles.filter((p) => p.browser === callingBrowser);
      if (candidates.length === 1) {
        currentProfile = profileKey(candidates[0].browser, candidates[0].directory);
        await chrome.storage.local.set({ currentProfile });
      }
    }

    const rules = await loadRules();

    mainUI.hidden = false;
    document.getElementById("switch-mode-link").hidden = false;
    currentProfileSelect.populateFree(profiles, currentProfile);
    const other = currentProfile
      ? profiles.find((p) => profileKey(p.browser, p.directory) !== currentProfile)
      : null;
    newProfileSelect.populateFree(
      profiles,
      other ? profileKey(other.browser, other.directory) : undefined
    );
    updateSecondBrowserGate();
    renderRules(rules);

    // Check for helper updates
    const versionCheck = await chrome.runtime.sendMessage({ action: "check_host_version" });
    if (versionCheck.outdated) {
      document.getElementById("update-banner").hidden = false;
    }
  } else {
    // Not signed in and not in local mode — show setup
    setupScreen.hidden = false;
  }
}

// ── Route activity log ──

function timeAgo(ts) {
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

async function renderRouteLog() {
  const logContainer = document.getElementById("route-log");
  const { routeLog = [] } = await chrome.storage.local.get("routeLog");
  if (routeLog.length === 0) { logContainer.hidden = true; return; }

  logContainer.hidden = false;
  logContainer.replaceChildren();

  const title = document.createElement("div");
  title.className = "route-log-title";
  title.textContent = "recent";
  logContainer.appendChild(title);

  for (const entry of routeLog) {
    const row = document.createElement("div");
    row.className = "route-log-entry";

    const dot = document.createElement("span");
    dot.className = `route-log-dot route-log-dot--${entry.success ? "ok" : "fail"}`;

    const host = document.createElement("span");
    host.className = "route-log-host";
    host.textContent = entry.host;

    const arrow = document.createTextNode(entry.incoming ? " \u2190 " : " \u2192 ");

    const profile = document.createElement("span");
    profile.className = "route-log-profile";
    profile.textContent = entry.success ? entry.profile : (entry.error || "failed");

    const time = document.createElement("span");
    time.className = "route-log-time";
    time.textContent = timeAgo(entry.time);

    row.append(dot, host, arrow, profile, time);
    logContainer.appendChild(row);
  }
}

// Sign-in finishes in another tab; when this page is still open (the
// welcome tab), move on as soon as the session lands.
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.authToken?.newValue && !setupScreen.hidden) init();
});

init().then(renderRouteLog);
