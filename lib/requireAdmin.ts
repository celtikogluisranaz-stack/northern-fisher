import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export async function requireAdmin() {
  const user = await currentUser()
  const email = user?.primaryEmailAddress
  const verified = email?.verification?.status === 'verified'

  if (
    !email ||
    !verified ||
    email.emailAddress.toLowerCase() !== process.env.ADMIN_EMAIL?.toLowerCase()
  ) {
    redirect('/')
  }
}