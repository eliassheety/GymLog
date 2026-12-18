# Gym Log

Kleine Handy-Web-App: Gym-Übungen als Kacheln (3 Sätze, vorausgefüllt vom letzten Mal, Hinweis zum Gewicht erhöhen) und Laufband-Einheiten mit Schritt- und Schrittäquivalent-Berechnung.

## Auf Firebase hochladen
1. Einmalig: `npm install -g firebase-tools` und `firebase login`
2. In der Firebase-Konsole ein neues Projekt anlegen (z. B. `gymlog-elias`) – oder ein bestehendes nehmen.
3. In diesem Ordner: `firebase use --add` → Projekt auswählen
4. `firebase deploy --only hosting`
5. Die angezeigte URL (…web.app) am Handy öffnen → "Zum Startbildschirm hinzufügen".

## Daten
Gespeichert wird lokal im Browser am Handy. Unter ⚙︎ → "Backup exportieren" regelmäßig sichern.

## Berechnung Laufband
- Schrittlänge Gehen ≈ 0,415 × Körpergröße (177 cm → 73 cm)
- Schrittäquivalent: ACSM-Gehformel, Netto-Energie-Faktor = 1 + 18 × Steigung (10 % → × 2,8)

## Timer-Benachrichtigung bei gesperrtem Handy (Firebase)
Der 3-Minuten-Timer meldet sich per Push-Benachrichtigung, auch wenn das Handy gesperrt ist.
Dafür gibt es zwei kleine Cloud Functions in `functions/` (Projekt im Blaze-Tarif, bleibt im Gratis-Kontingent):
`timer` plant die Meldung über Cloud Tasks ein, `timerPush` schickt sie nach Ablauf ans Handy.

Einmalig einrichten (am Computer, im Repo-Ordner):
1. `cd functions && npm install && npm run setup && cd ..` – erzeugt die Push-Schlüssel in `functions/.env` (nicht auf GitHub!)
2. `firebase use --add` → Firebase-Projekt auswählen
3. `firebase deploy --only functions`
Automatisch: GitHub Action `.github/workflows/deploy-functions.yml` deployt bei jeder Änderung in `functions/` (braucht das Secret `FIREBASE_SERVICE_ACCOUNT`). Die Push-Schlüssel werden daraus abgeleitet.

`functions/.env` gut aufheben: Neue Schlüssel funktionieren auch, dann meldet sich das Handy einfach neu an.
