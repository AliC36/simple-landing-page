/*
 * Gutschein-Einlösung – Konfiguration
 * ===================================
 * HIER die beiden n8n-Produktions-Webhooks eintragen (jeweils die "Production URL",
 * nicht die Test-URL). Solange ein Feld leer ist, sendet die Seite nichts und zeigt
 * den Hinweis "noch nicht eingerichtet".
 *
 * Diese Datei ist öffentlich lesbar. Niemals Passwörter oder API-Schlüssel eintragen.
 *
 * Link in der Gutschein-E-Mail:  .../redeem/?token=<eindeutiger Gutschein-Token>
 * Der Token muss lang und nicht erratbar sein (z. B. eine UUID), nicht der Gutschein-Code.
 *
 * Beide Webhooks: POST, Content-Type: application/json, Body: { "token": "<Token>" }
 * Die Antworten dürfen KEINE E-Mail-Adresse und keine anderen Kundendaten enthalten.
 *
 * 1) STATUS_WEBHOOK_URL – Status abfragen (löst NIE ein)
 *    Gültig:            HTTP 200  { "status": "valid",    "code": "AURELIA-1234" }
 *    Bereits eingelöst: HTTP 200  { "status": "redeemed", "code": "AURELIA-1234",
 *                                   "redeemedAt": "2026-12-01T19:42:07+01:00" }
 *    Unbekannter Token: HTTP 404  (oder HTTP 200 { "status": "invalid" })
 *
 * 2) REDEEM_WEBHOOK_URL – Einlösen (nur nach Klick auf "Jetzt einlösen")
 *    Jetzt eingelöst:   HTTP 200  { "success": true, "status": "redeemed",
 *                                   "code": "AURELIA-1234",
 *                                   "redeemedAt": "2026-12-01T19:42:07+01:00" }
 *    Schon eingelöst:   HTTP 409  { "success": false, "status": "redeemed",
 *                                   "code": "AURELIA-1234", "redeemedAt": "..." }
 *    Unbekannter Token: HTTP 404
 *
 * "redeemedAt" = Zeitpunkt aus n8n als ISO-Datum mit Sekunden und Zeitzone.
 * Die Seite zeigt ihn in deutscher Zeit (Europe/Berlin) an und erfindet nie selbst ein Datum.
 * n8n MUSS selbst sicherstellen, dass ein Gutschein nur einmal eingelöst werden kann.
 *
 * Beide Webhooks müssen Browser-Anfragen von der Website erlauben (CORS,
 * inklusive der OPTIONS-Anfrage), genau wie der bestehende Gutschein-Webhook.
 */
window.AURELIA_REDEEM_CONFIG = {
  STATUS_WEBHOOK_URL: "",
  REDEEM_WEBHOOK_URL: ""
};
