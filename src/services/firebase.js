/* ── Firebase Service ──
   Uses Firebase initialized in index.html <script type="module">
   and exposed on window.__firebase.
   This avoids npm install and CDN timing issues entirely. */

function fb() {
  return window.__firebase;
}

/* ── Auth ── */
export const signInWithGoogle = () => {
  const { auth, googleProvider, signInWithPopup } = fb();
  return signInWithPopup(auth, googleProvider);
};

export const signOutUser = () => {
  const { auth, signOut } = fb();
  return signOut(auth);
};

export const onAuthChange = (cb) => {
  const { auth, onAuthStateChanged } = fb();
  if (!auth) { cb(null); return () => {}; }
  return onAuthStateChanged(auth, cb);
};

/* ── Firestore: User Profile ── */
export const saveProfile = async (uid, data) => {
  const { db, firestoreOps: { doc, setDoc } } = fb();
  return setDoc(doc(db, 'users', uid), data, { merge: true });
};

export const getProfile = async (uid) => {
  const { db, firestoreOps: { doc, getDoc } } = fb();
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
};

/* ── Firestore: Choice History ── */
export const saveChoice = async (uid, choice) => {
  const { db, firestoreOps: { collection, addDoc, serverTimestamp } } = fb();
  return addDoc(collection(db, 'users', uid, 'choices'), {
    ...choice,
    timestamp: serverTimestamp(),
  });
};

export const getChoices = async (uid, limitCount = 20) => {
  const { db, firestoreOps: { collection, query, orderBy, limit, getDocs } } = fb();
  const q = query(
    collection(db, 'users', uid, 'choices'),
    orderBy('timestamp', 'desc'),
    limit(limitCount)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};
