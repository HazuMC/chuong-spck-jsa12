import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { isFirebaseConfigured } from '../config/firebase'
import { firebaseAuth, googleProvider } from '../lib/firebase'

const AuthContext = createContext(null)

const authErrorMessages = {
  'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ đăng nhập Google. Chưa có tài khoản nào được đăng nhập.',
  'auth/cancelled-popup-request': 'Một lần đăng nhập khác đang được mở. Hãy thử lại sau vài giây.',
  'auth/popup-blocked': 'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép pop-up cho trang này rồi thử lại.',
  'auth/unauthorized-domain':
    'Tên miền này chưa được cấp phép trong Firebase Authentication. Hãy thêm localhost vào Authorized domains.',
  'auth/operation-not-allowed': 'Google chưa được bật trong Firebase Authentication. Hãy bật nhà cung cấp Google trước.',
  'auth/network-request-failed': 'Không kết nối được tới Firebase. Hãy kiểm tra mạng và thử lại.',
  'auth/not-configured': 'Firebase chưa được cấu hình. Hãy thêm các biến môi trường trong tệp .env.local.',
}

function mapAuthError(error) {
  const code = error?.code || 'auth/unknown'
  return {
    code,
    message:
      authErrorMessages[code] ||
      'Không thể đăng nhập bằng Google. Vui lòng kiểm tra cấu hình Firebase và thử lại.',
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authReady, setAuthReady] = useState(false)
  const [signingIn, setSigningIn] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!firebaseAuth) {
      setAuthReady(true)
      return undefined
    }

    return onAuthStateChanged(
      firebaseAuth,
      (nextUser) => {
        setUser(nextUser)
        setAuthReady(true)
      },
      (authError) => {
        console.error('Không đọc được trạng thái đăng nhập Firebase:', authError)
        setError(mapAuthError(authError))
        setAuthReady(true)
      },
    )
  }, [])

  const signInWithGoogle = useCallback(async () => {
    if (!isFirebaseConfigured || !firebaseAuth || !googleProvider) {
      setError({
        code: 'auth/not-configured',
        message: authErrorMessages['auth/not-configured'],
      })
      return null
    }

    setSigningIn(true)
    setError(null)

    try {
      const result = await signInWithPopup(firebaseAuth, googleProvider)
      return result.user
    } catch (authError) {
      setError(mapAuthError(authError))
      return null
    } finally {
      setSigningIn(false)
    }
  }, [])

  const signOutUser = useCallback(async () => {
    if (!firebaseAuth) return

    setSigningOut(true)
    setError(null)

    try {
      await signOut(firebaseAuth)
    } catch (authError) {
      setError(mapAuthError(authError))
    } finally {
      setSigningOut(false)
    }
  }, [])

  const clearError = useCallback(() => setError(null), [])

  const value = useMemo(
    () => ({
      user,
      authReady,
      signingIn,
      signingOut,
      error,
      isFirebaseConfigured,
      signInWithGoogle,
      signOutUser,
      clearError,
    }),
    [user, authReady, signingIn, signingOut, error, signInWithGoogle, signOutUser, clearError],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth phải được dùng bên trong AuthProvider')
  }

  return context
}
