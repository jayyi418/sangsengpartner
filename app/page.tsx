import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import CTA from '@/components/CTA'

export default function Page() {
  return (
    <>
      <Nav />
      <main className="pt-16">
        <Hero />
        <Problem />
        <Features />
        <HowItWorks />
        <CTA />
      </main>
      <footer className="bg-charcoal py-8 text-center text-tx-muted text-sm">
        © 2026 상생파트너스. 소상공인과 함께 성장합니다.
      </footer>
    </>
  )
}
