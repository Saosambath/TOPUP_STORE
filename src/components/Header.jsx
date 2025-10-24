import * as Icons from "lucide-react"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-3">
        <div className="flex items-center justify-between h-16 md:h-[60px]">
          {/* Logo */}
          <div className="flex items-center gap-2.5 md:gap-3">
            <img 
                src="https://cdn-gop.garenanow.com/gop/app/0000/100/067/icon.png" 
                alt="Logo"
                className="w-8 h-8"
            />
            <div className="flex flex-col">
                <span className="text-red-600 font-medium text-lg leading-tight">FREE STOR</span>
            </div>
            {/* Vertical border */}
            <div className="h-4 border-r border-neutral-300"></div>
            <div className="flex flex-col">
                <span className="text-sm text-gray-600 leading-tight font-noto-thai">Official Top Up Center</span>
            </div>
            </div>

          {/* User Icon */}
          <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
            <Icons.MessagesSquare className="w-6 h-6 text-gray-800" />
          </button>
        </div>
      </div>
    </header>
  )
}