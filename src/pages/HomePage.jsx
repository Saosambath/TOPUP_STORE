import Header from "../components/Header"
import Banner from "../components/Banner"
import TopUp from "../components/TopUp"
import Footer from "../components/Footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pb-28">
        <Banner />
        <div className="max-w-5xl mx-auto py-3">
          <TopUp />
        </div>
      </main>
      {/* <Footer /> */}
    </div>
  )
}
