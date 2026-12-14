import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import firebaseConfig, { isFirebaseConfigured } from '../config/firebase'

let firebaseApp = null
let firebaseAuth = null
let googleProvider = null

if (isFirebaseConfigured) {
  firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
  firebaseAuth = getAuth(firebaseApp)
  googleProvider = new GoogleAuthProvider()
  googleProvider.setCustomParameters({ prompt: 'select_account' })
}

export { firebaseApp, firebaseAuth, googleProvider }
