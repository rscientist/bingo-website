const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

if (!firebase?.apps?.length) {
  firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const db = firebase.firestore();

const EMAILJS_PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_EMAILJS_SERVICE_ID";
const EMAILJS_TEMPLATE_CUSTOMER_NEQUI = "template_customer_nequi";
const EMAILJS_TEMPLATE_CUSTOMER_PIX   = "template_customer_pix";
const EMAILJS_TEMPLATE_CUSTOMER_ZELLE = "template_customer_zelle";
const EMAILJS_TEMPLATE_ADMIN_ALERT    = "template_admin_alert";

emailjs.init(EMAILJS_PUBLIC_KEY);

function pad3(n){ return String(n).padStart(3,'0'); }

async function getNumberDoc(numStr){ return db.collection('numbers').doc(numStr); }

async function initNumbersIfNeeded(){
  const meta = await db.collection('meta').doc('seed').get();
  if (meta.exists) return;
  const batch = db.batch();
  for (let i=0;i<1000;i++){
    const id = pad3(i);
    const ref = db.collection('numbers').doc(id);
    batch.set(ref, { status:'available', orderId:null, reservedUntil:null, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
  }
  batch.set(db.collection('meta').doc('seed'), { createdAt: firebase.firestore.FieldValue.serverTimestamp() });
  await batch.commit();
}
