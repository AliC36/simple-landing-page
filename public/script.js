document.getElementById("voucher-form").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("vorname").value.trim();
  var email = document.getElementById("email").value.trim();
  var consent = document.getElementById("consent").checked;
  var error = document.getElementById("error");

  var msg = "";
  if (!name) msg = "Bitte gib deinen Vornamen ein.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg = "Bitte gib eine gültige E-Mail-Adresse ein.";
  else if (!consent) msg = "Bitte bestätige das Häkchen.";

  if (msg) { error.textContent = msg; error.hidden = false; return; }
  error.hidden = true;

  // Hier können die Daten später an einen Server / Newsletter-Dienst geschickt werden.
  document.getElementById("thanks-title").textContent = "Grazie, " + name + "!";
  document.getElementById("form-view").hidden = true;
  document.getElementById("thanks-view").hidden = false;
});
