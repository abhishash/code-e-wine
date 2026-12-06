import type { Metadata } from 'next'
import { AuthScreen } from '@/components/auth-screen'

export const metadata: Metadata = {
  title: 'Reset password | Northstar',
  description: 'Recover access to your Northstar workspace.',
}

export default function ForgotPasswordPage() {
  return <AuthScreen mode="forgot" />
}