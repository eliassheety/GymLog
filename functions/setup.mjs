// Einmalig: erzeugt die Schlüssel für Push-Benachrichtigungen und speichert sie in functions/.env
// (die Datei wird NICHT auf GitHub hochgeladen – siehe .gitignore).
import fs from 'node:fs';
import webpush from 'web-push';
const f = new URL('./.env', import.meta.url);
if (fs.existsSync(f) && /VAPID_PRIVATE=/.test(fs.readFileSync(f, 'utf8'))) {
  console.log('functions/.env existiert schon – Schlüssel bleiben gleich.');
} else {
  const k = webpush.generateVAPIDKeys();
  fs.writeFileSync(f, `VAPID_PUBLIC=${k.publicKey}\nVAPID_PRIVATE=${k.privateKey}\n`);
  console.log('Schlüssel erzeugt und in functions/.env gespeichert.');
}
