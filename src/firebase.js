import { initializeApp} from 'firebase/app';
import { getAuth} from 'firebase/auth';
import { getFirestore} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBGLryztE5-An8XRLERCj_V7GL_2JbPkZo",
  authDomain: "gestionproyecto-4bc9f.firebaseapp.com",
  projectId: "gestionproyecto-4bc9f",
  storageBucket: "gestionproyecto-4bc9f.firebasestorage.app",
  messagingSenderId: "669410447951",
  appId: "1:669410447951:web:2b86b84d60f37159f7103a",
  measurementId: "G-YV5WJJ2D6Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);