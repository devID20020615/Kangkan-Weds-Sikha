import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'wedding-store.json');

export interface BlessingRecord {
  id: string;
  authorName: string;
  relation: 'family' | 'friends';
  city: string;
  message: string;
  createdAt: string;
}

export interface RsvpRecord {
  id: string;
  guestName: string;
  attendance: 'attending' | 'unable';
  events: 'both' | 'wedding' | 'reception';
  guestCount: number;
  phone: string;
  note: string;
  createdAt: string;
}

interface WeddingStore {
  blessings: BlessingRecord[];
  rsvps: RsvpRecord[];
}

const DEFAULT_STORE: WeddingStore = {
  blessings: [
    {
      id: 'seed-1',
      authorName: 'প্ৰণৱ আৰু মীৰা ৰয়',
      relation: 'family',
      city: 'গোৱালপাৰা',
      message:
        'কংকন আৰু শিখাৰ নতুন যুগ্ম জীৱন সুখ, শান্তি আৰু মৰমেৰে ভৰি পৰক। তোমালোক দুয়োৰে বাবে অশেষ আশীৰ্বাদ।',
      createdAt: '2026-11-18T10:30:00.000Z',
    },
    {
      id: 'seed-2',
      authorName: 'Ananya & Debashish Baruah',
      relation: 'friends',
      city: 'Guwahati',
      message:
        'Wishing Kangkan and Sikha a lifetime of warmth, laughter, and togetherness as precious as golden Muga silk. Cannot wait to celebrate in Matia!',
      createdAt: '2026-11-24T14:15:00.000Z',
    },
    {
      id: 'seed-3',
      authorName: 'ৰূপম কলিতা',
      relation: 'friends',
      city: 'বঙাইগাঁও',
      message:
        'শুভ বিবাহৰ হিয়াভৰা ওলগ আৰু শুভেচ্ছা জনালোঁ। ১১ আৰু ১৩ ডিচেম্বৰৰ মধুৰ সন্ধিয়ালৈ বাট চাই আছোঁ।',
      createdAt: '2026-11-29T09:00:00.000Z',
    },
  ],
  rsvps: [
    {
      id: 'rsvp-seed-1',
      guestName: 'Pranab Roy Family',
      attendance: 'attending',
      events: 'both',
      guestCount: 4,
      phone: '',
      note: '',
      createdAt: '2026-11-18T10:35:00.000Z',
    },
    {
      id: 'rsvp-seed-2',
      guestName: 'Ananya Baruah',
      attendance: 'attending',
      events: 'reception',
      guestCount: 2,
      phone: '',
      note: '',
      createdAt: '2026-11-24T14:20:00.000Z',
    },
  ],
};

function readStore(): WeddingStore {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
      return structuredClone(DEFAULT_STORE);
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<WeddingStore>;
    return {
      blessings: Array.isArray(parsed.blessings) ? parsed.blessings : structuredClone(DEFAULT_STORE.blessings),
      rsvps: Array.isArray(parsed.rsvps) ? parsed.rsvps : structuredClone(DEFAULT_STORE.rsvps),
    };
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

function writeStore(store: WeddingStore): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tempPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
}

function sanitizeText(input: unknown, maxLength: number): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
}

function computeRsvpSummary(rsvps: RsvpRecord[]) {
  let attendingResponses = 0;
  let totalAttendingGuests = 0;
  let weddingGuests = 0;
  let receptionGuests = 0;

  for (const r of rsvps) {
    if (r.attendance === 'attending') {
      attendingResponses += 1;
      totalAttendingGuests += r.guestCount;
      if (r.events === 'both' || r.events === 'wedding') {
        weddingGuests += r.guestCount;
      }
      if (r.events === 'both' || r.events === 'reception') {
        receptionGuests += r.guestCount;
      }
    }
  }

  return {
    totalResponses: rsvps.length,
    attendingResponses,
    totalAttendingGuests,
    weddingGuests,
    receptionGuests,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/blessings', (_req, res) => {
    const store = readStore();
    const sorted = [...store.blessings].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    res.json({ blessings: sorted });
  });

  app.post('/api/blessings', (req, res) => {
    const authorName = sanitizeText(req.body?.authorName, 80);
    const relation = req.body?.relation === 'family' ? 'family' : req.body?.relation === 'friends' ? 'friends' : null;
    const city = sanitizeText(req.body?.city, 60);
    const message = sanitizeText(req.body?.message, 400);

    if (authorName.length < 2) {
      res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!relation) {
      res.status(400).json({ error: 'Please select whether you are joining as family or friends.' });
      return;
    }
    if (message.length < 4) {
      res.status(400).json({ error: 'Please write a short blessing message (at least 4 characters).' });
      return;
    }

    const store = readStore();
    const record: BlessingRecord = {
      id: `blessing-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      authorName,
      relation,
      city,
      message,
      createdAt: new Date().toISOString(),
    };
    store.blessings.unshift(record);
    if (store.blessings.length > 250) {
      store.blessings = store.blessings.slice(0, 250);
    }
    writeStore(store);
    res.status(201).json({ blessing: record });
  });

  app.get('/api/rsvp/summary', (_req, res) => {
    const store = readStore();
    res.json({ summary: computeRsvpSummary(store.rsvps) });
  });

  app.post('/api/rsvp', (req, res) => {
    const guestName = sanitizeText(req.body?.guestName, 80);
    const attendance =
      req.body?.attendance === 'attending'
        ? 'attending'
        : req.body?.attendance === 'unable'
          ? 'unable'
          : null;
    const events =
      req.body?.events === 'both' || req.body?.events === 'wedding' || req.body?.events === 'reception'
        ? req.body.events
        : 'both';
    const rawCount = Number(req.body?.guestCount);
    const guestCount =
      attendance === 'unable'
        ? 0
        : Number.isInteger(rawCount) && rawCount >= 1 && rawCount <= 10
          ? rawCount
          : NaN;
    const phone = sanitizeText(req.body?.phone, 24);
    const note = sanitizeText(req.body?.note, 280);

    if (guestName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (!attendance) {
      res.status(400).json({ error: 'Please confirm whether you will be able to attend.' });
      return;
    }
    if (Number.isNaN(guestCount)) {
      res.status(400).json({ error: 'Number of guests must be between 1 and 10.' });
      return;
    }

    const store = readStore();
    const record: RsvpRecord = {
      id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      guestName,
      attendance,
      events,
      guestCount,
      phone,
      note,
      createdAt: new Date().toISOString(),
    };
    store.rsvps.unshift(record);
    writeStore(store);

    res.status(201).json({
      receipt: {
        id: record.id,
        guestName: record.guestName,
        attendance: record.attendance,
        events: record.events,
        guestCount: record.guestCount,
        createdAt: record.createdAt,
      },
      summary: computeRsvpSummary(store.rsvps),
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Wedding website server running on http://localhost:${PORT}`);
  });
}

startServer();
