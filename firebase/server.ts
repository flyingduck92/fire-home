import { cert, getApps, initializeApp, ServiceAccount } from 'firebase-admin/app'
import { Auth, getAuth } from 'firebase-admin/auth'
import { Firestore, getFirestore } from 'firebase-admin/firestore'

const serviceAccount = {
  "type": "service_account",
  "project_id": "fire-home-e4f09",
  "private_key_id": process.env.FIREBASE_PRIVATE_KEY_ID,
  "private_key": process.env.FIREBASE_PRIVATE_KEY,
  "client_email": process.env.FIREBASE_CLIENT_EMAIL,
  "client_id": process.env.FIREBASE_CLIENT_ID,
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40fire-home-e4f09.iam.gserviceaccount.com",
  "universe_domain": "googleapis.com"
}

const currentApps = getApps()
let firestore: Firestore
let auth: Auth

if (!currentApps.length) {
  const app = initializeApp({
    credential: cert(serviceAccount as ServiceAccount)
  })
  firestore = getFirestore(app)
  auth = getAuth(app)
} else {
  const app = currentApps[0]
  firestore = getFirestore(app)
  auth = getAuth(app)
}

export { firestore, auth }

export const getTotalPages = async (
  firestoreQuery: FirebaseFirestore.Query<FirebaseFirestore.DocumentData, FirebaseFirestore.DocumentData>,
  pageSize: number
) => {
  const queryCount = firestoreQuery.count()
  const countSnapshot = await queryCount.get()
  const countData = countSnapshot.data()
  const total = countData.count

  const totalPages = Math.ceil(total / pageSize)
  return totalPages
}

export const getPageNumbers = async (
  currentPage: number,
  totalPages: number
): Promise<number[]> => {

  if (totalPages <= 3) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  if (currentPage <= 2) {
    return [1, 2, 3]
  }

  if (currentPage >= totalPages - 1) {
    return [totalPages - 2, totalPages - 1, totalPages]
  }

  return [currentPage - 1, currentPage, currentPage + 1,]
}