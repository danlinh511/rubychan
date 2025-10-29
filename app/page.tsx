import Header from "@/components/header"
import Hero from "@/components/hero"
import CareGuides from "@/components/care-guides"
import Nutrition from "@/components/nutrition"
import Health from "@/components/health"
import Behavior from "@/components/behavior"
import Footer from "@/components/footer"
import ChatbotWidget from "@/components/chatbot-widget"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <CareGuides />
      <Nutrition />
      <Health />
      <Behavior />
      <Footer />
      <ChatbotWidget />
    </main>
  )
}
