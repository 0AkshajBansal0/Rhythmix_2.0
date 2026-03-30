import Sidebar from '@/components/layout/Sidebar'
import Navbar from '@/components/layout/Navbar'
import BottomNav from '@/components/layout/BottomNav'
import MiniPlayer from '@/components/player/MiniPlayer'

export default function UserLayout({ children }) {
  return (
    <div className="min-h-screen bg-bg-base">
      <Sidebar />
      <div className="md:ml-16 xl:ml-60 flex flex-col min-h-screen transition-all duration-300">
        <Navbar />
        <main className="flex-1 pb-36 md:pb-24">
          {children}
        </main>
      </div>
      <MiniPlayer />
      <BottomNav />
    </div>
  )
}
