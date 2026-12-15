import { LandingPage } from '@/components/landing/landing-page'
import { getDemoSentence } from '@/lib/api'

export default async function Page() {
  return <LandingPage demoSentence={await getDemoSentence()} />
}
