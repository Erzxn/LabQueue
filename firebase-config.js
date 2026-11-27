const firebaseConfig = {
  apiKey: "AIzaSyCyUJYhsGodr57MZsJ5nj6ToVDS_9F8n4E",
  authDomain: "labqueue-m1.firebaseapp.com",
  databaseURL: "https://labqueue-m1-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "labqueue-m1",
  storageBucket: "labqueue-m1.firebasestorage.app",
  messagingSenderId: "993476013562",
  appId: "1:993476013562:web:822716c1b3e86f1e6a8843",
  measurementId: "G-PLX73TLE2X"
};

const ROOM = (new URLSearchParams(location.search).get('room') || 'm1-1').replace(/[.#$\[\]\/]/g, '');
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const auth = firebase.auth();
const TS = firebase.database.ServerValue.TIMESTAMP;
const R = p => db.ref('rooms/' + ROOM + '/' + p);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));

let off = 0;
db.ref('.info/serverTimeOffset').on('value', s => off = s.val() || 0);

const fmt = ms => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};
const fmtClock = ts => ts ? new Date(Number(ts)).toLocaleTimeString('th-TH', { hour:'2-digit', minute:'2-digit', second:'2-digit' }) : '-';
const prioName = p => p === 1 ? 'ด่วน' : p === 2 ? 'ปกติ' : 'รอตรวจ';