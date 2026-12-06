import type { Metadata } from 'next'
import { AuthScreen } from '@/components/auth-screen'

export const metadata: Metadata = {
  title: 'Sign in | Northstar',
  description: 'Sign in to your Northstar workspace.',
}

export default function LoginPage() {
  return <AuthScreen mode="login" />
}