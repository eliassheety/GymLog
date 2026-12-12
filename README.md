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
