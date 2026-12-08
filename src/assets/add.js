// Friend invitation page (/add/?u=<username>): points the button at the app with that @username.
// The username is checked against the app's rules before it is shown or used in a link.
(function () {
  var params = new URLSearchParams(window.location.search);
  var lang = document.documentElement.lang;

  // Visitors whose browser is not in Spanish get the English page, keeping the invitation.
  // "lang" marks a choice made with the language switch, so it never redirects again.
  if (lang === "es" && !params.has("lang") && !/^es\b/i.test(navigator.language || "es")) {
    window.location.replace("/en/add/" + window.location.search);
    return;
  }

  var switcher = document.querySelector("a.lang");
  if (switcher) {
    params.set("lang", "1");
    switcher.setAttribute("href", switcher.getAttribute("href") + "?" + params.toString());
    params.delete("lang");
  }

  var username = (params.get("u") || "").trim().replace(/^@/, "").toLowerCase();
  if (!/^[a-z0-9_]{3,24}$/.test(username)) {
    document.getElementById("invite-help").hidden = true;
    return;
  }

  var tag = "@" + username;
  document.getElementById("invite-open").setAttribute("href", "carlector://add/" + username);
  document.getElementById("invite-tag").textContent = tag;

  var title = document.getElementById("invite-title");
  var brand = title.querySelector(".nowrap");
  title.textContent = (lang === "es" ? tag + " te invita a " : tag + " invites you to ");
  title.appendChild(brand);
  document.title = lang === "es" ? tag + " te invita a Carlector" : tag + " invites you to Carlector";
})();
