// Leitet die Push-Schlüssel (VAPID) fest aus dem Firebase-Zugangsschlüssel ab und schreibt functions/.env.
// So braucht es kein zweites Geheimnis: gleicher Zugangsschlüssel → gleiche Push-Schlüssel.
// Wird der Zugangsschlüssel getauscht, meldet sich das Handy beim nächsten Timer einfach neu an.
import fs from 'node:fs';
import crypto from 'node:crypto';
const sa = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const b64u = b => b.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const priv = crypto.createHmac('sha256', sa.private_key).update('gymlog-vapid-v1').digest();
const ecdh = crypto.createECDH('prime256v1'); ecdh.setPrivateKey(priv);
fs.writeFileSync(new URL('./.env', import.meta.url), `VAPID_PUBLIC=${b64u(ecdh.getPublicKey())}\nVAPID_PRIVATE=${b64u(priv)}\n`);
console.log('Push-Schlüssel abgeleitet.');
