/* Gym Log – Push-Benachrichtigung für den 3-Minuten-Timer
   timer      (HTTP)  : GET  → öffentlicher Push-Schlüssel
                        POST {action:'start', id, sub, seconds} → Benachrichtigung in X s einplanen (Cloud Tasks)
                        POST {action:'cancel', id}              → eingeplante Benachrichtigung löschen
   timerPush  (Task)  : wird nach Ablauf von Cloud Tasks aufgerufen und schickt die Push-Nachricht ans Handy */
const { onRequest } = require('firebase-functions/v2/https');
const { onTaskDispatched } = require('firebase-functions/v2/tasks');
const { initializeApp } = require('firebase-admin/app');
const { getFunctions } = require('firebase-admin/functions');
const webpush = require('web-push');

initializeApp();
const REGION = 'europe-west1';
const small = { region: REGION, memory: '128MiB', cpu: 'gcf_gen1', maxInstances: 2 };

function vapid() {
  webpush.setVapidDetails('mailto:gymlog@example.com', process.env.VAPID_PUBLIC, process.env.VAPID_PRIVATE);
}

exports.timerPush = onTaskDispatched(
  { ...small, retryConfig: { maxAttempts: 2, minBackoffSeconds: 5 }, rateLimits: { maxConcurrentDispatches: 5 } },
  async (req) => {
    vapid();
    const { sub, id } = req.data;
    try {
      await webpush.sendNotification(sub,
        JSON.stringify({ title: 'Satzpause vorbei', body: 'Los geht’s – nächster Satz 💪', id }),
        { TTL: 60, urgency: 'high' });
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) return; // Abo abgelaufen – nichts zu tun
      throw e;
    }
  });

exports.timer = onRequest({ ...small, cors: true }, async (req, res) => {
  if (req.method === 'GET') { res.json({ publicKey: process.env.VAPID_PUBLIC }); return; }
  if (req.method !== 'POST') { res.status(405).end(); return; }
  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  const { action, id, sub, seconds } = b;
  if (!/^[a-z0-9]{8,40}$/i.test(id || '')) { res.status(400).json({ error: 'id' }); return; }
  const queue = getFunctions().taskQueue(`locations/${REGION}/functions/timerPush`);
  if (action === 'cancel') {
    try { await queue.delete(id); } catch (e) { /* schon gelaufen oder nicht vorhanden */ }
    res.json({ ok: true }); return;
  }
  if (!sub || typeof sub.endpoint !== 'string' || !sub.endpoint.startsWith('https://') || !sub.keys) {
    res.status(400).json({ error: 'sub' }); return;
  }
  const delay = Math.min(900, Math.max(5, Math.round(Number(seconds) || 180)));
  await queue.enqueue({ sub, id }, { scheduleDelaySeconds: delay, id });
  res.json({ ok: true, delay });
});
