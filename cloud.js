/* অনলাইন প্রোফাইল (Firebase)। তথ্য আগের মতোই ব্রাউজারে লেখা হয়; এই ফাইল সেটি অ্যাকাউন্টের সঙ্গে মিলিয়ে রাখে। */
import config from './firebase-config.js';
const A = window.mjAuth;
const SDK = 'https://www.gstatic.com/firebasejs/12.19.0/';
const PART = 200000;
let sdk;

async function load() {
  if (sdk) return sdk;
  const [app, au, fs] = await Promise.all(['app', 'auth', 'firestore-lite'].map(n => import(SDK + 'firebase-' + n + '.js')));
  const fb = app.initializeApp(config);
  sdk = { au, fs, auth: au.getAuth(fb), db: fs.getFirestore(fb) };
  await sdk.auth.authStateReady();
  return sdk;
}

/* ---- দুই জায়গার তথ্য একত্র করা ---- */
const parse = s => { try { return JSON.parse(s); } catch (e) { return null; } };
const idOf = x => JSON.stringify(x && x.record ? [x.record.date, x.record.title, x.record.wpm] : x);
function merge(k, local, remote, dirty) {
  if (remote === null) return local;
  if (local === null) return remote;
  const a = parse(local), b = parse(remote);
  if (Array.isArray(a) && Array.isArray(b)) {
    const seen = new Map();
    [...b, ...a].forEach(x => seen.set(idOf(x), x));
    const time = x => Number(x && (x.time || x.timestamp || x.at)) || 0;
    return JSON.stringify([...seen.values()].sort((x, y) => time(x) - time(y)).slice(k === 'mjTypingSpeedHistory' ? -200 : -100));
  }
  if (k === 'mjEnglishCourseProgress_v3' && a && b && Array.isArray(a.completed) && Array.isArray(b.completed)) {
    return JSON.stringify({ ...(dirty ? b : a), ...(dirty ? a : b), completed: [...new Set([...b.completed, ...a.completed])] });
  }
  return dirty ? local : remote;
}

/* ---- প্রতিটি তথ্য কয়েক টুকরায় রাখা হয় (এক ডকুমেন্টের সীমার জন্য) ---- */
const ref = (uid, id) => sdk.fs.doc(sdk.db, 'users', uid, 'data', id);
async function pull(uid) {
  const snap = await sdk.fs.getDocs(sdk.fs.collection(sdk.db, 'users', uid, 'data'));
  const docs = {};
  snap.forEach(d => { docs[d.id] = d.data(); });
  const out = {};
  for (const k of A.KEYS) {
    if (!docs[k]) continue;
    let s = '';
    for (let i = 0; i < docs[k].n; i++) s += docs[k + '~' + i]?.v ?? '';
    out[k] = { v: s, t: docs[k].t, n: docs[k].n };
  }
  return out;
}
async function push(uid, k, value, oldN) {
  const batch = sdk.fs.writeBatch(sdk.db), parts = [];
  for (let i = 0; i < value.length; i += PART) parts.push(value.slice(i, i + PART));
  /* ইমোজির মাঝখানে কাটা পড়া ঠেকানো */
  for (let i = 0; i < parts.length - 1; i++) {
    const c = parts[i].charCodeAt(parts[i].length - 1);
    if (c >= 0xD800 && c <= 0xDBFF) { parts[i + 1] = parts[i].slice(-1) + parts[i + 1]; parts[i] = parts[i].slice(0, -1); }
  }
  const t = Date.now();
  parts.forEach((v, i) => batch.set(ref(uid, k + '~' + i), { v }));
  for (let i = parts.length; i < oldN; i++) batch.delete(ref(uid, k + '~' + i));
  batch.set(ref(uid, k), { n: parts.length, t });
  await batch.commit();
  return { t, n: parts.length };
}

/* আগেরবার কী মেলানো হয়েছিল তার ছোট ছাপ */
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return s.length + ':' + (h >>> 0); };
const uidLocal = id => 'f_' + id;
const metaKey = id => 'mjSync:' + id;
const meta = id => parse(localStorage.getItem(metaKey(id))) || {};
const saveMeta = (id, m) => localStorage.setItem(metaKey(id), JSON.stringify(m));

let busy = null;
/* ব্রাউজার ও অ্যাকাউন্টের তথ্য মেলানো। ব্রাউজারে নতুন কিছু এলে true ফেরত দেয়। */
function sync() {
  if (busy) return busy;
  busy = (async () => {
    await load();
    const user = sdk.auth.currentUser, id = A.uid;
    if (!user || uidLocal(user.uid) !== id) return false;
    const remote = await pull(user.uid), m = meta(id);
    let changed = false;
    for (const k of A.KEYS) {
      const local = A.read(k, id), r = remote[k] || null, last = m[k] || {};
      const localNew = local !== null && hash(local) !== last.h;
      const remoteNew = r !== null && r.t !== last.t;
      if (!localNew && !remoteNew) continue;
      let next = local;
      if (remoteNew) next = localNew ? merge(k, local, r.v, !!last.h) : r.v;
      if (next !== local) {
        if (A.read(k, id) !== local) continue; /* এর মধ্যে নতুন ফল লেখা হলে পরেরবার */
        A.write(k, id, next); changed = true;
      }
      let t = r ? r.t : 0;
      if (!r || next !== r.v) t = (await push(user.uid, k, next, r ? r.n : 0)).t;
      m[k] = { h: hash(next), t };
      saveMeta(id, m);
    }
    return changed;
  })().finally(() => { busy = null; });
  return busy;
}

const friendly = e => ({
  'auth/email-already-in-use': 'এই নম্বর বা ইমেইলে আগে থেকেই অ্যাকাউন্ট আছে। লগইন করুন।',
  'auth/invalid-credential': 'নম্বর/ইমেইল বা পাসওয়ার্ড মিলছে না।',
  'auth/wrong-password': 'নম্বর/ইমেইল বা পাসওয়ার্ড মিলছে না।',
  'auth/user-not-found': 'নম্বর/ইমেইল বা পাসওয়ার্ড মিলছে না।',
  'auth/too-many-requests': 'অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।',
  'auth/network-request-failed': 'ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।',
  'auth/weak-password': 'আরও শক্ত পাসওয়ার্ড দিন (কমপক্ষে ৬ অক্ষর)।'
}[e && e.code] || 'কাজটি করা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।');

/* মোবাইল নম্বরকে লগইনের জন্য ভেতরে একটি ঠিকানায় বদলানো হয়; কোনো SMS বা মেইল যায় না। */
const address = id => id.includes('@') ? id : id + '@phone.mjtypinglab.invalid';
function remember(user, login, name) {
  const users = A.users(), id = uidLocal(user.uid);
  users[id] = { name: name || user.displayName || 'ব্যবহারকারী', login, cloud: true, created: Date.parse(user.metadata.creationTime) || Date.now() };
  A.saveUsers(users); A.login(id);
  return id;
}

if (config.apiKey) {
  window.mjCloud = {
    friendly, sync,
    async signup(login, pass, name, copyGuest) {
      await load();
      const { user } = await sdk.au.createUserWithEmailAndPassword(sdk.auth, address(login), pass);
      await sdk.au.updateProfile(user, { displayName: name });
      const id = uidLocal(user.uid);
      if (copyGuest) A.KEYS.forEach(k => { const v = A.read(k, null); if (v !== null) A.write(k, id, v); });
      remember(user, login, name);
    },
    async login(login, pass) {
      await load();
      const { user } = await sdk.au.signInWithEmailAndPassword(sdk.auth, address(login), pass);
      remember(user, login);
    },
    async reset(email) { await load(); await sdk.au.sendPasswordResetEmail(sdk.auth, email); },
    async logout() {
      try { await sync(); } catch (e) { if (!confirm('কিছু তথ্য অনলাইনে জমা হয়নি। তবু লগআউট করবেন? তথ্য এই ডিভাইসে থেকে যাবে।')) return false; await load(); }
      const id = A.uid, clear = sdk.auth.currentUser && await sync().then(() => true, () => false);
      await sdk.au.signOut(sdk.auth); A.logout();
      /* অনলাইনে জমা হয়ে গেলে ভাগাভাগি করা ডিভাইসে কোনো কপি রাখা হয় না */
      if (clear) { const users = A.users(); delete users[id]; A.saveUsers(users); A.KEYS.forEach(k => A.write(k, id, null)); localStorage.removeItem(metaKey(id)); }
      return true;
    },
    async remove(pass) {
      await load();
      const user = sdk.auth.currentUser, id = A.uid;
      await sdk.au.reauthenticateWithCredential(user, sdk.au.EmailAuthProvider.credential(user.email, pass));
      const snap = await sdk.fs.getDocs(sdk.fs.collection(sdk.db, 'users', user.uid, 'data'));
      const batch = sdk.fs.writeBatch(sdk.db); snap.forEach(d => batch.delete(d.ref)); await batch.commit();
      await sdk.au.deleteUser(user);
      const users = A.users(); delete users[id]; A.KEYS.forEach(k => A.write(k, id, null)); localStorage.removeItem(metaKey(id)); A.saveUsers(users); A.logout();
    }
  };
  /* লগইন থাকা অবস্থায়: পেজ খুললে মেলানো, তারপর নতুন ফল জমা হলে পাঠানো */
  if (A.user && A.user.cloud) {
    const status = t => { const e = document.getElementById('acSync'); if (e) e.textContent = t; };
    const run = async first => {
      try {
        const changed = await sync();
        if (!sdk.auth.currentUser) { A.logout(); location.reload(); return; }
        status('✅ অনলাইনে জমা আছে');
        /* পেজ খোলার সময় অন্য ডিভাইসের তথ্য এলে একবার নতুন করে দেখানো */
        const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName) && document.activeElement.value;
        if (changed && first && !typing) location.reload();
      } catch (e) { console.warn('sync', e); status('⚠️ এখন অনলাইনে জমা করা যায়নি, পরে আবার চেষ্টা হবে।'); }
    };
    run(true);
    let seen = '';
    const stamp = () => A.KEYS.map(k => (A.read(k, A.uid) || '').length + ':' + (A.read(k, A.uid) || '').slice(-40)).join('|');
    seen = stamp();
    setInterval(() => { const s = stamp(); if (s !== seen && !document.hidden) { seen = s; run(false); } }, 8000);
    document.addEventListener('visibilitychange', () => { if (document.hidden) run(false); });
    addEventListener('online', () => run(false));
  }
}
window.mjCloudReady = true;
dispatchEvent(new Event('mj-cloud'));
