//src/components/TopUp.jsx
"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import * as Icons from "lucide-react"
import Banner from "./Banner"

const games = [
  { gid: 1, game: "shell", title: "Shell Top Up", icon: "https://downloadr2.apkmirror.com/wp-content/uploads/2024/05/42/6632d219632fb_com.mobile.legends.png", badge: false, banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/FF-f997537d.jpg",
    product : {
      hot: [
        { pid: 1, game: "freefire", title: "25", price: 0.41, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 2, game: "freefire", title: "100", price: 1.64, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 3, game: "freefire", title: "310", price: 5.08, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 4, game: "freefire", title: "520", price: 8.52, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 5, game: "freefire", title: "1.060", price: 17.38, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 6, game: "freefire", title: "2.180", price: 35.74, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 7, game: "freefire", title: "5.600", price: 91.8, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 8, game: "freefire", title: "11.500", price: 188.52, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
      ],
      deals: [
        {
          pid: 9,
          game: "freefire",
          title: "Weekly Membership",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-purple-400 to-purple-600",
        },
        {
          pid: 10,
          game: "freefire",
          title: "Monthly Membership",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-yellow-400 to-orange-500",
        },
        {
          pid: 11,
          game: "freefire",
          title: "Weekly Lite",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-blue-400 to-blue-600",
        },
        {
          pid: 12,
          game: "freefire",
          title: "Evo Access 3D",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-red-500 to-red-700",
        },
        {
          pid: 13,
          game: "freefire",
          title: "Evo Access 7D",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-red-500 to-red-700",
        },
        {
          pid: 14,
          game: "freefire",
          title: "Evo Access 30D",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-red-500 to-red-700",
        },
      ],
      double: [
        {
          pid: 16,
          game: "freefire",
          title: "Weekly Membership",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-purple-400 to-purple-600",
        },
        {
          pid: 17,
          game: "freefire",
          title: "Monthly Membership",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-yellow-400 to-orange-500",
        },
        {
          pid: 18,
          game: "freefire",
          title: "Weekly Lite",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-blue-400 to-blue-600",
        },
        {
          pid: 19,
          game: "freefire",
          title: "Evo Access 3D",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-red-500 to-red-700",
        },
        {
          pid: 20,
          game: "freefire",
          title: "Evo Access 7D",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-red-500 to-red-700",
        },
        {
          pid: 21,
          game: "freefire",
          title: "Evo Access 30D",
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
          color: "from-red-500 to-red-700",
        },
      ],
    }
  },
  { gid: 2, game: "freefire", title: "Free Fire", icon: "https://i.pinimg.com/736x/20/35/79/203579c9624624c2b16771f3ec91bf9a.jpg", badge: true, banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/FF-f997537d.jpg" },
  { gid: 3, game: "cod", title: "Call of Duty", icon: "https://i.imgur.com/Rdmsom3.png", badge: true, banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/FF-f997537d.jpg" },
  { gid: 4, game: "df", title: "Delta Force", icon: "https://i.pinimg.com/736x/94/76/bb/9476bb2a4d3910f6c63819d27abd24ef.jpg", badge: true, banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/FF-f997537d.jpg" },
  { gid: 5, game: "hok", title: "HOK", icon: "https://i.pinimg.com/736x/34/66/03/346603fe9ff5b071463b03e550dac76a.jpg", badge: true, banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/FF-f997537d.jpg" },
  { gid: 6, game: "pubg", title: "PUBG", icon: "https://upload.wikimedia.org/wikipedia/en/thumb/4/44/PlayerUnknown%27s_Battlegrounds_Mobile.webp/180px-PlayerUnknown%27s_Battlegrounds_Mobile.webp.png", badge: true, banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/FF-f997537d.jpg" },
  { gid: 7, game: "gu", title: "Garena Undawn", icon: "https://downloadr2.apkmirror.com/wp-content/uploads/2024/05/42/6632d219632fb_com.mobile.legends.png", badge: true },
  { gid: 8, game: "sd", title: "Speed Drifters", icon: "https://downloadr2.apkmirror.com/wp-content/uploads/2024/05/42/6632d219632fb_com.mobile.legends.png", badge: true },
]

const paymentMethods = [
  {
    id: 1,
    name: "ABA",
    logo: "https://luffytopup.com/public/logo/aba/aba2.svg",
    price: "$0.41",
    subtext: "Scan to pay with any banking app",
  },
  {
    id: 2,
    name: "ACLEDA",
    logo: "https://www.acledabank.com.kh/kh/assets/download_material/download-logo-icon.png",
    price: "$0.41",
    subtext: "Scan to pay with any banking",
  },
]

export default function TopUpAndDeals() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState("purchase")
  const [selectedItem, setSelectedItem] = useState(1)
  const [selectedPayment, setSelectedPayment] = useState(1)
  const [playerId, setPlayerId] = useState("")

  // Find item by pid - search in all product categories
  const findItemByPid = (pid) => {
    const allItems = [...product.hot, ...product.deals, ...product.double]
    return allItems.find(item => item.pid.toString() === pid.toString())
  }

  // Update URL when item is selected
  const handleItemSelect = (item) => {
    setSelectedItem(item.pid)
    
    const params = new URLSearchParams(searchParams.toString())
    params.set('game', item.game)
    params.set('item', item.pid.toString())
    
    navigate(`?${params.toString()}`, { replace: true })
  }

  // Update URL when payment method is selected
  const handlePaymentSelect = (payment) => {
    setSelectedPayment(payment.id)
    
    const params = new URLSearchParams(searchParams.toString())
    params.set('payment', payment.name.toLowerCase()) // Convert to lowercase when setting URL
    
    navigate(`?${params.toString()}`, { replace: true })
  }

  // Auto-select item and payment from URL parameters on component mount
  useEffect(() => {
    const gameParam = searchParams.get('game')
    const itemParam = searchParams.get('item')
    const paymentParam = searchParams.get('payment')
    
    console.log('URL Params:', { gameParam, itemParam, paymentParam })
    
    if (itemParam) {
      const item = findItemByPid(itemParam)
      console.log('Found item:', item)
      if (item) {
        setSelectedItem(item.pid)
      }
    }
    
    if (paymentParam) {
      const payment = paymentMethods.find(method => 
        method.name.toLowerCase() === paymentParam.toLowerCase() // Convert both to lowercase for comparison
      )
      console.log('Found payment:', payment)
      if (payment) {
        setSelectedPayment(payment.id)
      }
    }
  }, [searchParams])

  return (
    <div>
      {/* Game Section */}
      <section className="px-3 py-3">
        <h2 className="text-[18px] font-bold text-[#28292F] font-metropolis">Game Selection</h2>
        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 pt-3">
          {games.map((game) => (
            <button
              key={game.gid}
              className="flex flex-col items-center gap-2 p-2 rounded-lg group"
            >
              <div className="relative">
                <img
                  src={game.icon || "/placeholder.svg"}
                  alt={game.title}
                  className="w-20 h-20 rounded-2xl object-cover"
                />
              </div>
              <span className="text-xs text-center text-gray-700 line-clamp-2 leading-tight">{game.title}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="px-3 py-3 rounded-lg">
        {/* Featured Game Banner */}
        <div className="mb-4 relative flex items-center overflow-hidden rounded-t-lg lg:rounded-lg" id="app-banner">
          <div 
            className="absolute h-full w-full rounded-t-lg bg-[#BDBDC5] bg-cover bg-center lg:rounded-lg rtl:-scale-x-100" 
            style={{ banner: 'url("https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/FF-f997537d.jpg")' }}
          ></div>
          <div className="relative flex items-center p-4 lg:p-6">
            <img 
              src={games[1].icon}
              alt={games.title}
              className="h-11 w-11 lg:h-[72px] lg:w-[72px]" 
            />
            <div className="ms-3 flex flex-col items-start lg:ms-5">
              <div className="mb-1 text-base/none font-bold text-white lg:text-2xl/none">
                {games[1].title}
              </div>
              <div className="flex items-center rounded border border-white/50 bg-black/[0.65] px-1.5 py-[5px] text-xs/none font-medium text-white lg:text-sm/none">
                <svg width="1em" height="1em" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="me-1">
                  <path d="M54.125 34.1211C55.2966 32.9495 55.2966 31.05 54.125 29.8784C52.9534 28.7069 51.0539 28.7069 49.8823 29.8784L38.0037 41.7571L32.125 35.8784C30.9534 34.7069 29.0539 34.7069 27.8823 35.8784C26.7108 37.05 26.7108 38.9495 27.8823 40.1211L35.8823 48.1211C37.0539 49.2926 38.9534 49.2926 40.125 48.1211L54.125 34.1211Z" fill="currentColor"></path>
                  <path fillRule="evenodd" clipRule="evenodd" d="M43.4187 3.4715C41.2965 2.28554 38.711 2.28554 36.5889 3.4715L8.07673 19.4055C6.19794 20.4555 4.97252 22.4636 5.02506 24.7075C5.36979 39.43 10.1986 63.724 37.0183 76.9041C38.8951 77.8264 41.1125 77.8264 42.9893 76.9041C69.809 63.724 74.6377 39.43 74.9825 24.7075C75.035 22.4636 73.8096 20.4555 71.9308 19.4055L43.4187 3.4715ZM39.5159 8.7091C39.8191 8.53968 40.1885 8.53968 40.4916 8.7091L68.9826 24.6313C68.6493 38.3453 64.2154 59.7875 40.343 71.5192C40.135 71.6214 39.8725 71.6214 39.6646 71.5192C15.7921 59.7875 11.3583 38.3453 11.025 24.6313L39.5159 8.7091Z" fill="currentColor"></path>
                </svg>
                100% Secure Payment
              </div>
            </div>
          </div>
        </div>
        
        {/* Check ID Section */}
        <div className="flex items-center gap-2.5 my-6">
          <div className="flex items-center justify-center w-7 h-7 bg-[#E8252C] text-white font-bold  rounded-md text-sm">
            1
          </div>
          <h2 className="text-[20px] font-bold text-[#28292F] font-metropolis">Login</h2>
        </div>

        {/* Player ID Input */}
        <div className="bg-[#f4f4f4] rounded-md shadow-sm border border-gray-200 p-4 space-y-4 md:max-w-2xl">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              Player ID
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </label>
            <div className="flex">
              <input
                type="text"
                value={playerId}
                onChange={(e) => setPlayerId(e.target.value)}
                placeholder="Please enter player ID here"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg rounded-r-none border-r-0  focus:outline-none focus:!border-gray-400 focus:ring-[#E8252C] focus:border-transparent"
              />
              <button className="px-6 py-3 bg-[#E8252C] text-white font-semibold  rounded-r-lg rounded-l-none hover:bg-[#C91F25] transition-colors">
                Check
              </button>
            </div>
          </div>

          {/* Social Login */}
          <div>
            <p className="text-sm text-gray-600 font-noto-thai mb-3">Or login with your game account</p>
            <div className="flex gap-3">
              <button className="flex items-center justify-center w-10 h-10 bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-lg transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </button>
              <button className="flex items-center justify-center w-10 h-10 bg-white hover:bg-gray-50 border border-gray-300 rounded-lg transition-colors">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </button>
              <button className="flex items-center justify-center w-10 h-10 bg-black hover:bg-gray-900 text-white rounded-lg transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </button>
              <button className="flex items-center justify-center w-10 h-10 bg-[#0077FF] hover:bg-[#0066DD] text-white rounded-lg transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.162 18.994c.609 0 .858-.406.851-.915-.031-1.917.714-2.949 2.059-1.604 1.488 1.488 1.796 2.519 3.603 2.519h3.2c.808 0 1.126-.26 1.126-.668 0-.863-1.421-2.386-2.625-3.504-1.686-1.565-1.765-1.602-.313-3.486 1.801-2.339 4.157-5.336 2.073-5.336h-3.981c-.772 0-.828.435-1.103 1.083-.995 2.347-2.886 5.387-3.604 4.922-.751-.485-.407-2.406-.35-5.261.015-.754.011-1.271-1.141-1.539-.629-.145-1.241-.205-1.809-.205-2.273 0-3.841.953-2.95 1.119 1.571.293 1.42 3.692 1.054 5.16-.638 2.556-3.036-2.024-4.035-4.305-.241-.548-.315-.974-1.175-.974h-3.255c-.492 0-.787.16-.787.516 0 .602 2.96 6.72 5.786 9.77 2.756 2.975 5.48 2.708 7.376 2.708z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-3 py-3">
        {/* Section Package */}
        <div className="flex items-center gap-2.5 mb-6">
          <div className="flex items-center justify-center w-7 h-7 bg-[#E8252C] text-white font-bold rounded-md text-sm">
            2
          </div>
          <h2 className="text-[20px] font-bold text-[#28292F] font-metropolis">Top-up Amount</h2>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("purchase")}
            className={`px-6 py-1 border-2 rounded-full font-medium transition-colors ${
              activeTab === "purchase"
                ? "!border-[#E8252C] bg-red-50 text-[#E8252C]"
                : "bg-white text-gray-700 border border-gray-100 hover:bg-gray-50"
            }`}
          >
            Purchase
          </button>
          <button
            onClick={() => setActiveTab("redeem")}
            className={`px-6 py-1 border-2 rounded-full font-medium transition-colors ${
              activeTab === "redeem"
                ? "!border-[#E8252C] bg-red-50 text-[#E8252C]"
                : "bg-white text-gray-700 border border-gray-100 hover:bg-gray-50"
            }`}
          >
            Redeem
          </button>
        </div>

        {/* Amount Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {product.hot.map((item) => (
            <button
              key={item.pid}
              onClick={() => handleItemSelect(item)}
              className={`px-4 py-5 rounded-lg border-2 transition-all ${
                selectedItem === item.pid
                  ? "border-[#E8252C] bg-red-50"
                  : "border-gray-100 bg-white hover:border-gray-300/50"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <img 
                  src={item.icon} 
                  alt={item.title}
                  className="w-5 h-5"
                />
                <span className="text-[18px] font-semibold !text-[#323232] font-sans">
                  {item.title.toLocaleString()}
                </span>
              </div>
            </button>
          ))}
        </div>

        {product?.deals?.length > 0 && (
          <>
            <div className="flex items-center gap-3 mb-3 mt-4">
              <h2 className="text-base font-bold text-gray-400 whitespace-nowrap">Special Deals</h2>
              <div className="bg-gray-200 h-[0.1px] w-full"></div>
            </div>

            {/* Deals Grid*/}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {product.deals.map((item) => (
                <button
                  key={item.pid}
                  onClick={() => handleItemSelect(item)}
                  className={`group relative rounded-lg border-2 border-transparent p-2 transition-colors ${
                    selectedItem === item.pid
                      ? "!border-[#E8252C]"
                      : "!border-gray-100 bg-white hover:border-gray-300/50"
                  }`}
                >
                  <div className="aspect-[6/3] relative">
                    <img src={item.icon} alt={item.title} className="w-full h-full object-cover rounded-md" />
                    <div className="absolute inset-0" />
                  </div>
                  <div className="pt-2">
                    <h3 className="text-black font-normal text-[14px] font-metropolis flex items-center gap-2">
                      {item.title}
                      <Icons.CircleQuestionMark className="w-3 h-3 text-red-500" />
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
        {product?.double?.length > 0 && (
          <>
            <div className="flex items-center gap-3 mb-3 mt-4">
              <h2 className="text-base font-bold text-gray-400 whitespace-nowrap">Double Diamonds</h2>
              <div className="bg-gray-200 h-[0.1px] w-full"></div>
            </div>
            <div className="mb-6 p-3 cu-bg-10 border border-yellow-100 rounded-lg">
              <h3 className="text-xs font-bold text-[#E8252C] mb-2 leading-none tracking-tight">
                ព័ត៌មានពិសេស៖ Double Diamonds
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-800 space-y-1 leading-none tracking-tight">
                <li className="text-xs">
                  ការទិញដំបូងនៃកញ្ចប់ 50, 150, 250 និង 500 Diamonds ក្នុងម៉ឺនុយ Double Diamonds 
                  នឹងទទួលបាន <span className="text-xs font-bold text-[#E8252C]">Double Diamonds</span>។
                </li>
                <li className="text-xs">ចំនួន Diamonds ទទួលសរុប៖</li>
                <ul className="list-inside list-decimal ml-5 space-y-1 text-xs leading-none tracking-tight">
                  <li>50 ដំបូង៖ 50 + 50 Bonus = <span className="font-bold">100</span></li>
                  <li>150 ដំបូង៖ 150 + 150 Bonus = <span className="font-bold">300</span></li>
                  <li>250 ដំបូង៖ 250 + 250 Bonus = <span className="font-bold">500</span></li>
                  <li>500 ដំបូង៖ 500 + 500 Bonus = <span className="font-bold">1000</span></li>
                </ul>
                <li className="text-xs">
                  Double Diamonds អនុវត្តបានតែមួយដងប៉ុណ្ណោះ សម្រាប់កញ្ចប់នីមួយៗ មិនថាដាក់ពី Website ឬ Platform មួយណាក៏ដោយ។
                </li>
              </ul>
            </div>

            {/* Double Grid*/}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {product.double.map((item) => (
                <button
                  key={item.pid}
                  onClick={() => handleItemSelect(item)}
                  className={`group relative rounded-lg border-2 border-transparent p-2 transition-colors ${
                    selectedItem === item.pid
                      ? "!border-[#E8252C]"
                      : "!border-gray-100 bg-white hover:border-gray-300/50"
                  }`}
                >
                  <div className="aspect-[6/3] relative">
                    <img src={item.icon} alt={item.title} className="w-full h-full object-cover rounded-md" />
                    <div className="absolute inset-0" />
                  </div>
                  <div className="pt-2">
                    <h3 className="text-black font-normal text-[14px] font-metropolis flex items-center gap-2">
                      {item.title}
                      <Icons.CircleQuestionMark className="w-3 h-3 text-red-500" />
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="px-3 py-3">
        {/* Payment Section */}
        <div className="flex items-center gap-2.5 mb-4">
          <div className="flex items-center justify-center w-7 h-7 bg-[#E8252C] text-white font-bold rounded-md text-sm">
            3
          </div>
          <h2 className="text-[20px] font-bold text-[#28292F] font-metropolis">Payment</h2>
        </div>

        {selectedPayment && (
          <div className="flex items-center gap-2 mb-3 text-xs text-gray-400">
            <Icons.Receipt className="w-4 h-4" />
            <span>
              {paymentMethods.find(method => method.id === selectedPayment)?.subtext}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => handlePaymentSelect(method)}
              className={`relative p-3 rounded-lg border-2 transition-all ${
                selectedPayment === method.id
                  ? "border-[#E8252C] bg-red-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              {method.badge && (
                <div className="absolute -top-2.5 left-4 bg-[#E8252C] text-white text-[10px] font-semibold px-2 py-0.5 rounded whitespace-nowrap">
                  {method.badge}
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {method.logo ? (
                    <div className="flex items-center gap-2">
                      <img
                        src={method.logo || "/placeholder.svg"}
                        alt={method.name}
                        className="h-10 w-auto object-contain"
                      />
                      <div className="flex items-start flex-col">
                        {method.name && (
                          <span className="text-xs font-semibold text-orange-600">
                            {method.name}
                          </span>
                        )}
                        {method.subtext && <span className="text-[12px] text-gray-500">{method.subtext}</span>}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-3xl">{method.icon}</span>
                      {method.name && (
                        <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                          {method.name}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {method.price && <div className="text-base font-bold text-gray-700">{method.price}</div>}
              </div>
            </button>
          ))}
        </div>

        {/* Not Available*/}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <h3 className="text-base font-semibold text-gray-400 whitespace-nowrap">Not available</h3>
            <div className="bg-gray-200 h-[0.1px] w-full"></div>
          </div>
          <div className="bg-gray-50 rounded-lg border border-gray-200 p-3">
            <div className="flex items-center gap-3 opacity-60">
              <div className="flex items-center gap-1">
                <div className="w-10 h-7 bg-gray-300 rounded flex items-center justify-center text-white text-xs font-bold">
                  MC
                </div>
                <div className="w-10 h-7 bg-gray-700 rounded flex items-center justify-center text-white text-xs font-bold">
                  VISA
                </div>
              </div>
              <span className="text-sm text-gray-600">Not available for this item</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}