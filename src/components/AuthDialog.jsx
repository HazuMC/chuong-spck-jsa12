import { useEffect } from 'react'
import { AlertCircle, CheckCircle2, LoaderCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { missingFirebaseEnvVars } from '../config/firebase'
import Button from './ui/Button'
import Modal from './ui/Modal'
import GoogleMark from './GoogleMark'
import UserAvatar from './UserAvatar'

export default function AuthDialog({ open, onClose }) {
  const {
    user,
    signingIn,
    error,
    isFirebaseConfigured,
    signInWithGoogle,
    clearError,
  } = useAuth()

  useEffect(() => {
    if (open) clearError()
  }, [open, clearError])

  useEffect(() => {
    if (open && user) onClose()
  }, [open, user, onClose])

  const handleContinue = async () => {
    const signedInUser = await signInWithGoogle()
    if (signedInUser) onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Đăng nhập CINEVERSE" size="md">
      {user ? (
        <div className="space-y-5">
          <div className="flex items-center gap-4 rounded-[10px] border border-white/10 bg-white/[0.03] p-4">
            <UserAvatar user={user} size="lg" />
            <div className="min-w-0">
              <p className="truncate font-semibold text-bone">{user.displayName || 'Khách Google'}</p>
              <p className="mt-1 truncate text-sm text-mist">{user.email}</p>
            </div>
            <CheckCircle2 className="ml-auto size-5 shrink-0 text-[#69D898]" aria-hidden="true" />
          </div>
          <p className="text-sm leading-6 text-mist">
            Tài khoản đã được kết nối. Tên và email của bạn sẽ đi kèm đơn demo được lưu trên thiết bị này.
          </p>
          <Button variant="secondary" size="lg" className="w-full" onClick={onClose}>
            Tiếp tục đặt vé
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          <p className="max-w-[46ch] text-[15px] leading-7 text-mist">
            Dùng tài khoản Google để xác nhận bạn là ai khi lưu đơn demo. CINEVERSE không nhận hay lưu mật khẩu Google của bạn.
          </p>

          {!isFirebaseConfigured ? (
            <div className="rounded-[10px] border border-amber/25 bg-amber/[0.06] p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 size-5 shrink-0 text-amber" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-semibold text-bone">Chưa kết nối Firebase</p>
                  <p className="mt-1 text-sm leading-6 text-mist">
                    Thêm cấu hình Firebase vào tệp <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-bone">.env.local</code> rồi khởi động lại máy chủ để bật đăng nhập Google. Hướng dẫn từng bước có trong <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-bone">README.md</code>.
                  </p>
                  <p className="mt-3 text-xs leading-5 text-mist">
                    Biến còn thiếu: {missingFirebaseEnvVars.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {error ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-[10px] border border-signal/35 bg-signal/[0.08] px-4 py-3 text-sm leading-6 text-bone"
            >
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-[#FF6B70]" aria-hidden="true" />
              <span>{error.message}</span>
            </div>
          ) : null}

          <Button
            variant="light"
            size="xl"
            className="w-full"
            onClick={handleContinue}
            disabled={signingIn}
          >
            {signingIn ? (
              <>
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                Đang đăng nhập…
              </>
            ) : (
              <>
                <GoogleMark className="size-[18px]" />
                Continue with Google
              </>
            )}
          </Button>

          <p className="text-center text-xs leading-5 text-mist">
            Firebase Authentication sẽ mở cửa sổ Google. Đóng cửa sổ đó nếu bạn muốn huỷ.
          </p>
        </div>
      )}
    </Modal>
  )
}
