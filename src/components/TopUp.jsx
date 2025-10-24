//src/components/TopUp.jsx
"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import * as Icons from "lucide-react"

const games = [
  { 
    gid: 1, 
    game: "freefire", 
    title: "Free Fire", 
    icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/icon.png", 
    zone: false, 
    badge: false, 
    banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/FF-f997537d.jpg",
    product: {
      hot: [
        { pid: 1, title: "25", price: 0.41, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 2, title: "100", price: 1.64, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 3, title: "310", price: 5.08, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 4, title: "520", price: 8.52, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 5, title: "1.060", price: 17.38, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 6, title: "2.180", price: 35.74, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 7, title: "5.600", price: 91.8, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 8, title: "11.500", price: 188.52, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
      ],
      deals: [
        {
          pid: 9,
          title: "Weekly Membership",
          price: 1.49,
          icon: "https://i.imgur.com/2SBjm4u.png",
        },
        {
          pid: 10,
          title: "Monthly Membership",
          price: 2.99,
          icon: "https://i.imgur.com/RzAviiC.png",
        },
        {
          pid: 11,
          title: "Weekly Lite",
          price: 0.99,
          icon: "https://i.imgur.com/XH3OrTK.png",
        },
        {
          pid: 12,
          title: "Evo Access 3D",
          price: 0.59,
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
        },
        {
          pid: 13,
          title: "Evo Access 7D",
          price: 0.99,
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
        },
        {
          pid: 14,
          title: "Evo Access 30D",
          price: 1.99,
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
        },
      ],
      double: [],
    }
  },
  { 
    gid: 2, 
    game: "pubg", 
    title: "PUBG Mobile", 
    icon: "https://i.pinimg.com/736x/20/35/79/203579c9624624c2b16771f3ec91bf9a.jpg", 
    badge: true, 
    banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/COD-0e2d3b97.jpg",
    product: {
      hot: [
        { pid: 101, title: "60", price: 0.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 102, title: "325", price: 4.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 103, title: "660", price: 9.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 104, title: "1800", price: 24.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
      ],
      deals: [
        {
          pid: 105,
          title: "PUBG Monthly Pass",
          price: 1.99,
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
        },
        {
          pid: 106,
          title: "Royale Pass",
          price: 3.99,
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
        },
      ],
      double: []
    }
  },
  { 
    gid: 3, 
    game: "cod", 
    title: "Call of Duty", 
    icon: "https://i.imgur.com/Rdmsom3.png", 
    badge: true, 
    banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/FF-f997537d.jpg",
    product: {
      hot: [
        { pid: 201, title: "80", price: 0.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 202, title: "500", price: 4.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 203, title: "1100", price: 9.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
      ],
      deals: [
        {
          pid: 204,
          title: "Battle Pass",
          price: 1.99,
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
        },
      ],
      double: []
    }
  },
  { 
    gid: 4, 
    game: "hayday", 
    title: "Hay Day", 
    icon: "https://i.imgur.com/Rdmsom3.png", 
    badge: true, 
    banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/FF-f997537d.jpg",
    product: {
      hot: [
        { pid: 201, title: "80", price: 0.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 202, title: "500", price: 4.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 203, title: "1100", price: 9.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
      ],
      deals: [
        {
          pid: 204,
          title: "Battle Pass",
          price: 1.99,
          icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/rebate/0000/000/002/logo.png",
        },
      ],
      double: []
    }
  },
  { 
    gid: 10, 
    game: "mlbb", 
    title: "Mobile Legends", 
    icon: "https://downloadr2.apkmirror.com/wp-content/uploads/2024/05/42/6632d219632fb_com.mobile.legends.png", 
    zone: true, 
    badge: true, 
    banner: "https://cdn-gop.garenanow.com/gop/mshop/www/live/assets/COD-0e2d3b97.jpg",
    product: {
      hot: [
        { pid: 301, title: "86", price: 1.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 302, title: "257", price: 4.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
        { pid: 303, title: "429", price: 7.99, icon: "https://cdn-gop.garenanow.com/gop/app/0000/100/067/point.png" },
      ],
      deals: [],
      double: [
        {
          pid: 16,
          title: "50+50",
          price: 1.99,
          icon: "https://img-cdn-sg.payermax.com/shoplay365/prod/upload/app-goods/520241231104302933.png",
        },
        {
          pid: 17,
          title: "150+150",
          price: 1.99,
          icon: "https://img-cdn-sg.payermax.com/shoplay365/prod/upload/app-goods/520241231104302933.png",
        },
        {
          pid: 18,
          title: "250+250",
          price: 1.99,
          icon: "https://img-cdn-sg.payermax.com/shoplay365/prod/upload/app-goods/520241231104302933.png",
        },
        {
          pid: 19,
          title: "500+500",
          price: 1.99,
          icon: "https://img-cdn-sg.payermax.com/shoplay365/prod/upload/app-goods/520241231104302933.png",
        },
      ],
    }
  },
]

const paymentMethods = [
  {
    id: 1,
    name: "ABA x LUFFYTOPUP",
    logo: "https://luffytopup.com/public/logo/aba/aba2.svg",
    subtext: "Scan to pay with any banking",
    title: "Scan to pay with LUFFYTOPUP",
  },
  {
    id: 2,
    name: "ACLEDA",
    logo: "https://www.acledabank.com.kh/kh/assets/download_material/download-logo-icon.png",
    subtext: "Scan to pay with any banking",
    title: "Scan to pay with any banking",
  },
]

export default function TopUpAndDeals() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState("purchase")
  const [selectedGame, setSelectedGame] = useState(games[0])
  const [selectedPayment, setSelectedPayment] = useState(1)
  const [Terms, setTerms] = useState(true)

  const [userId, setUserId] = useState('')
  const [zoneId, setZoneId] = useState('')
  const [uidError, setUidError] = useState('')
  const [zidError, setZidError] = useState('')
  const [isChecking, setChecking] = useState(false)
  const [apiRes, setApiRes] = useState(null)
  const [canBuy, setCanBuy] = useState(false)
  const [Product, setProduct] = useState(null)

  const handleTermsChange = (checked) => {
    setTerms(checked)
  }
  const handleCheckId = async () => {
    setUidError('')
    setZidError('')

    let hasError = false

    if (!userId) {
      setUidError('Please enter player ID')
      hasError = true
    }
    if (selectedGame.zone && !zoneId) {
      setZidError('Please enter Zone')
      hasError = true
    }

    if (hasError) {
      setApiRes(null)
      return
    }

    setChecking(true)
    setApiRes(null)

    try {
      const response = await fetch('https://luffytopup.com/api/v1/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: userId,
          zone: zoneId || "0000",
          game: selectedGame.game
        }),
      })

      const data = await response.json()
      setApiRes(data)

    } catch (error) {
      setApiRes({
        success: false,
        message: 'Network error. Please try again.'
      })
    } finally {
      setChecking(false)
    }
  }

  // Find item by pid - search in current game's product categories
  const findItemByPid = (pid) => {
    const allItems = [
      ...selectedGame.product.hot, 
      ...selectedGame.product.deals, 
      ...selectedGame.product.double
    ]
    return allItems.find(item => item.pid.toString() === pid.toString())
  }

  // Handle game selection
  const handleGameSelect = (game) => {
    setSelectedGame(game)
    setProduct(null) // Reset selected item when game changes
    setApiRes(null) // Reset API response when game changes
    
    const params = new URLSearchParams(searchParams.toString())
    params.set('game', game.game)
    params.delete('item') // Remove item param when game changes
    
    navigate(`?${params.toString()}`, { replace: true })
  }

  // Update URL when item is selected
  const handleItemSelect = (item) => {
    setProduct(item)
    
    const params = new URLSearchParams(searchParams.toString())
    params.set('game', selectedGame.game)
    params.set('item', item.pid.toString())
    
    navigate(`?${params.toString()}`, { replace: true })
  }

  // Update URL when payment method is selected
  const handlePaymentSelect = (payment) => {
    setSelectedPayment(payment.id)
    
    const params = new URLSearchParams(searchParams.toString())
    params.set('payment', payment.name.toLowerCase())
    
    navigate(`?${params.toString()}`, { replace: true })
  }

  // Handle Buy Now function
  const handleBuyNow = () => {
    window.location.href = 'https://luffytopup.com/plugins/checkout.php'
  }

  useEffect(() => {
    const enableBuy = apiRes?.success === true && apiRes?.restrict === false && Product && Terms
    setCanBuy(enableBuy)
  }, [apiRes, Product, Terms])

  // Auto-select game and item from URL parameters on component mount
  useEffect(() => {
    const gameParam = searchParams.get('game')
    const itemParam = searchParams.get('item')
    const paymentParam = searchParams.get('payment')
    
    console.log('URL Params:', { gameParam, itemParam, paymentParam })
    
    if (gameParam) {
      const game = games.find(g => g.game === gameParam)
      if (game) {
        setSelectedGame(game)
        
        // Only set item if it belongs to the selected game
        if (itemParam) {
          const allItems = [...game.product.hot, ...game.product.deals, ...game.product.double]
          const item = allItems.find(i => i.pid.toString() === itemParam.toString())
          if (item) {
            setProduct(item)
          }
        }
      }
    }
    
    if (paymentParam) {
      const payment = paymentMethods.find(method => 
        method.name.toLowerCase() === paymentParam.toLowerCase()
      )
      if (payment) {
        setSelectedPayment(payment.id)
      }
    }
  }, [searchParams])

  // Auto-set zoneId to "0000" for games that don't require zone
  useEffect(() => {
    if (!selectedGame.zone) {
      setZoneId(selectedGame.zone === "0000" ? "0000" : "");
    } else {
      if (!zoneId) {
        setZoneId("");
      }
    }
  }, [selectedGame])

  return (
    <div>
      {/* Game Section */}
      <section className="px-3 py-3">
        <h2 className="text-[18px] font-bold text-[#28292F] font-metropolis">Game Selection</h2>
        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 pt-3">
          {games.map((game) => (
            <button
              key={game.gid}
              onClick={() => handleGameSelect(game)}
              className={`flex flex-col items-center gap-2 p-2 rounded-xl group transition-all`}
            >
              <div className="relative">
                <div className={`w-25 h-25 rounded-2xl overflow-hidden relative ${
                  selectedGame.gid === game.gid 
                    ? "border-[4px] border-[#E8252C]" 
                    : "border-[4px] border-transparent"
                }`}>
                  <img
                    src={game.icon || "/placeholder.svg"}
                    alt={game.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Selected indicator - red checkmark */}
                  {selectedGame.gid === game.gid && (
                    <div className="absolute top-0 left-0 w-6 h-6 bg-[#E8252C] clip-diagonal">
                      <svg 
                        width="10" 
                        height="8" 
                        viewBox="0 0 13 10" 
                        fill="white" 
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute top-1 left-1"
                      >
                        <path 
                          fillRule="evenodd" 
                          clipRule="evenodd" 
                          d="M0.683616 3.34767C0.966833 3.06852 1.41058 3.02521 1.74384 3.24419L4.84892 5.28428L11.2468 0.49236C11.5616 0.256548 12.0047 0.286191 12.2843 0.561764C12.5639 0.837337 12.594 1.27411 12.3548 1.58439L6.77224 8.82375C6.70207 8.92749 6.62168 9.02414 6.53224 9.1123C5.82037 9.81394 4.68878 9.84975 3.93408 9.21971L3.77319 9.07952C3.75044 9.05904 3.72815 9.03804 3.70636 9.01656C3.5095 8.82253 3.36114 8.59882 3.26127 8.36003L0.578633 4.39267C0.35646 4.06419 0.4004 3.62682 0.683616 3.34767Z" 
                        />
                      </svg>
                    </div>
                  )}
                </div>
                
                {game.badge && (
                  <div className="absolute -top-1 -right-0.5 bg-[#E8252C] text-white text-[10px] font-bold px-2 py-0.5 rounded-md leading-none shadow-sm border-2 border-white">
                    Hot
                  </div>
                )}
              </div>
              <span className={`text-sm text-center line-clamp-2 leading-tight font-medium ${
                selectedGame.gid === game.gid ? "text-[#D81A0D]" : "text-gray-700"
              }`}>
                {game.title}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="px-3 py-3 rounded-lg">
        {/* Featured Game Banner */}
        <div className="mb-4 relative flex items-center overflow-hidden rounded-t-lg lg:rounded-lg" id="app-banner">
          <div 
            className="absolute h-full w-full rounded-t-lg bg-[#BDBDC5] bg-cover bg-center lg:rounded-lg rtl:-scale-x-100" 
            style={{ backgroundImage: `url("${selectedGame.banner}")` }}
          ></div>
          <div className="relative flex items-center p-4 lg:p-6">
            <img 
              src={selectedGame.icon}
              alt={selectedGame.title}
              className="h-11 w-11 lg:h-[72px] lg:w-[72px] rounded-lg" 
            />
            <div className="ms-3 flex flex-col items-start lg:ms-5">
              <div className="mb-1 text-base/none font-bold text-white lg:text-2xl/none">
                {selectedGame.title}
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
        <div className="flex items-center gap-2.5 my-6 relative">
          <div className="flex items-center justify-center w-7 h-7 bg-[#E8252C] text-white font-bold rounded-sm text-base relative">
            1
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white clip-diagonal-180">
              <svg 
                width="8" 
                height="6" 
                viewBox="0 0 13 10" 
                fill="white" 
                xmlns="http://www.w3.org/2000/svg"
                className="absolute top-0.5 left-0.5"
              >
              </svg>
            </div>
          </div>
          <h2 className="text-[20px] font-bold text-[#28292F] font-metropolis">Enter Player ID</h2>
        </div>

        {/* Player ID Input */}
        <div className={`bg-[#f4f4f4] rounded-md shadow-sm border border-gray-200 p-3 space-y-3 ${selectedGame.zone ? 'md:max-w-3xl' : 'md:max-w-xl'}`}>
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

            {/* Desktop Layout */}
            <div className="hidden md:flex gap-3 items-start">
              <div className="flex-1 flex flex-col">
                <input
                  type="text"
                  value={userId}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/\D/g, '')
                    setUserId(cleaned)
                    setApiRes(null)
                    if (uidError) setUidError('')
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleCheckId()
                    }
                  }}
                  placeholder="Please enter player ID here"
                  className="w-full px-4 py-2 text-gray-900 font-normal border border-gray-300 rounded-lg focus:outline-none focus:!border-gray-400 focus:ring-[#E8252C] focus:border-transparent"
                />
                {uidError && (
                  <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                    {uidError}
                  </p>
                )}
              </div>
              
              {selectedGame.zone && (
                <div className="w-[30%] flex flex-col">
                  <input
                    type="text"
                    value={zoneId}
                    onChange={(e) => {
                      const cleaned = e.target.value.replace(/\D/g, '')
                      setZoneId(cleaned)
                      setApiRes(null)
                      if (zidError) setZidError('')
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleCheckId()
                      }
                    }}
                    placeholder="Zone here"
                    className="w-full px-4 py-2 text-gray-900 font-normal border border-gray-300 rounded-lg focus:outline-none focus:!border-gray-400 focus:ring-[#E8252C] focus:border-transparent"
                  />
                  {zidError && (
                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                      {zidError}
                    </p>
                  )}
                </div>
              )}
              
              <div className="flex flex-col justify-start">
                <button 
                  onClick={handleCheckId} 
                  disabled={isChecking}
                  className="px-6 py-2 bg-[#E8252C] text-white font-semibold rounded-lg hover:bg-[#C91F25] transition-colors disabled:opacity-50"
                >
                  {isChecking ? 'Check' : 'Check'}
                </button>
              </div>
            </div>

            {/* Mobile Layout */}
            <div className="md:hidden space-y-3">
              <div className="flex gap-3">
                {/* Player ID Input with error */}
                <div className={`${selectedGame.zone ? 'w-[60%]' : 'w-full'} flex flex-col`}>
                  <input
                    type="text"
                    value={userId}
                    onChange={(e) => {
                      const cleaned = e.target.value.replace(/\D/g, '')
                      setUserId(cleaned)
                      setApiRes(null)
                      if (uidError) setUidError('')
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleCheckId()
                      }
                    }}
                    placeholder="Please enter player ID here"
                    className="w-full px-4 py-2 text-gray-900 font-normal border border-gray-300 rounded-lg focus:outline-none focus:!border-gray-400 focus:ring-[#E8252C] focus:border-transparent"
                  />
                  {uidError && (
                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                      {uidError}
                    </p>
                  )}
                </div>
                
                {/* Zone ID Input with error */}
                {selectedGame.zone && (
                  <div className="w-[40%] flex flex-col">
                    <input
                      type="text"
                      value={zoneId}
                      onChange={(e) => {
                        const cleaned = e.target.value.replace(/\D/g, '')
                        setZoneId(cleaned)
                        setApiRes(null)
                        if (zidError) setZidError('')
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleCheckId()
                        }
                      }}
                      placeholder="Zone ID here"
                      className="w-full px-4 py-2 text-gray-900 font-normal border border-gray-300 rounded-lg focus:outline-none focus:!border-gray-400 focus:ring-[#E8252C] focus:border-transparent"
                    />
                    {zidError && (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        {zidError}
                      </p>
                    )}
                  </div>
                )}
              </div>
              
              {/* Check Button */}
              <div className="flex justify-end">
                <button 
                  onClick={handleCheckId} 
                  disabled={isChecking}
                  className="px-6 py-2 bg-[#E8252C] text-white font-semibold rounded-lg hover:bg-[#C91F25] transition-colors disabled:opacity-50"
                >
                  {isChecking ? 'Check' : 'Check'}
                </button>
              </div>
            </div>
            
            {/* API Response Display */}
            {apiRes && (
              <div className="mt-3">
                <div className="flex items-center gap-2">
                  <div
                    className={`${
                      apiRes?.success === true && apiRes?.restrict === false && apiRes?.region !== "restricted"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {apiRes?.success === true && apiRes?.restrict === false && apiRes?.region !== "restricted" ? (
                      <Icons.UserRoundCheck style={{ width: "1rem", height: "1rem" }} />
                    ) : (
                      <Icons.UserRoundX style={{ width: "1rem", height: "1rem" }} />
                    )}
                  </div>

                  <span
                    className={`text-sm font-medium ${
                      apiRes?.success === true && apiRes?.restrict === false && apiRes?.region !== "restricted"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {apiRes?.success === true && apiRes?.restrict === false && apiRes?.region !== "restricted" ? (
                      <span>{apiRes.name}</span>
                    ) : apiRes?.restrict === true || apiRes?.region === "others" ? (
                      <span>Region not supported ({apiRes.region})</span>
                    ) : (
                      <span>Not Found</span>
                    )}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Social Login */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 font-noto-thai">Or login with our media</p>
            <div className="flex gap-3">
              <button className="flex items-center justify-center w-8 h-8 bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-lg transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </button>
              <button className="flex items-center justify-center w-8 h-8 bg-black hover:bg-gray-900 text-white rounded-lg transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
            </button>
              <button className="flex items-center justify-center w-8 h-8 bg-black hover:bg-gray-900 text-white rounded-lg transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </button>
              <button className="flex items-center justify-center w-8 h-8 bg-[#0077FF] hover:bg-[#0066DD] text-white rounded-lg transition-colors">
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
          <div className="flex items-center justify-center w-7 h-7 bg-[#E8252C] text-white font-bold rounded-sm text-base relative">
            2
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white clip-diagonal-180">
              <svg 
                width="8" 
                height="6" 
                viewBox="0 0 13 10" 
                fill="white" 
                xmlns="http://www.w3.org/2000/svg"
                className="absolute top-0.5 left-0.5"
              >
              </svg>
            </div>
          </div>
          <h2 className="text-[20px] font-bold text-[#28292F] font-metropolis">Select Product</h2>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {selectedGame.product.hot.map((item) => (
            <button
              key={item.pid}
              onClick={() => handleItemSelect(item)}
              className={`px-4 py-5 rounded-lg border-2 transition-all ${
                Product?.pid === item.pid
                  ? "border-[#E8252C] bg-red-50"
                  : "border-gray-100 bg-white hover:border-gray-300/50"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <img 
                  src={item.icon} 
                  alt={item.title}
                  className="w-4 h-4 sm:w-5 sm:h-5"
                />
                <span className="text-[14px] sm:text-[16px] font-semibold !text-[#323232] font-sans">
                  {item.title.toLocaleString()}
                </span>
              </div>
            </button>
          ))}
        </div>

        {selectedGame.product?.deals?.length > 0 && (
          <>
            <div className="flex items-center gap-3 mb-3 mt-4">
              <h2 className="text-base font-bold text-gray-400 whitespace-nowrap">Special Deals</h2>
              <div className="bg-gray-200 h-[0.1px] w-full"></div>
            </div>

            {/* Deals Grid*/}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              {selectedGame.product.deals.map((item) => (
                <button
                  key={item.pid}
                  onClick={() => handleItemSelect(item)}
                  className={`group relative rounded-lg border-2 border-transparent p-2 transition-colors ${
                    Product?.pid === item.pid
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
                      <Icons.CircleQuestionMark className="w-3.5 h-3.5 text-red-500" />
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
        {selectedGame.product?.double?.length > 0 && (
          <>
            <div className="flex items-center gap-3 mb-3 mt-4">
              <h2 className="text-base font-bold text-gray-400 whitespace-nowrap">Double Diamonds</h2>
              <div className="bg-gray-200 h-[0.1px] w-full"></div>
            </div>
            <div className="mb-6 p-3 cu-bg-10 border border-yellow-100 bg-yellow-50/50 rounded-lg">
              <h3 className="text-xs font-bold text-[#E8252C] font-notoKhmer mb-2 leading-none tracking-tight">
                ព័ត៌មានពិសេស៖ Double Diamonds
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-800 font-notoKhmer space-y-1 leading-none tracking-tight">
                <li className="text-xs">
                  ការទិញដំបូងនៃកញ្ចប់ 50, 150, 250 និង 500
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
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              {selectedGame.product.double.map((item) => (
                <button
                  key={item.pid}
                  onClick={() => handleItemSelect(item)}
                  className={`group relative rounded-lg border-2 border-transparent p-2 transition-colors ${
                    Product?.pid === item.pid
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
                      <Icons.CircleQuestionMark className="w-3.5 h-3.5 text-red-500" />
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
          <div className="flex items-center justify-center w-7 h-7 bg-[#E8252C] text-white font-bold rounded-sm text-base relative">
            3
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white clip-diagonal-180">
              <svg 
                width="8" 
                height="6" 
                viewBox="0 0 13 10" 
                fill="white" 
                xmlns="http://www.w3.org/2000/svg"
                className="absolute top-0.5 left-0.5"
              >
              </svg>
            </div>
          </div>
          <h2 className="text-[20px] font-bold text-[#28292F] font-metropolis">Payment</h2>
        </div>

        {selectedPayment && (
          <div className="flex items-center gap-1 mb-4 text-xs text-gray-400">
            <Icons.Receipt className="w-4 h-4" />
            <span>
              {paymentMethods.find(method => method.id === selectedPayment)?.title}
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
                          <span className="text-sm font-semibold text-gray-800">
                            {method.name}
                          </span>
                        )}
                        {method.subtext && <span className="text-[13px] text-gray-500">{method.subtext}</span>}
                      </div>
                    </div>
                  ) : (
                    null
                  )}
                </div>
                {/* {Product?.price !== undefined && (
                  <div className="text-sm font-bold text-gray-700">${Product.price}</div>
                )} */}
              </div>
            </button>
          ))}
        </div>
        {/* Terms and Conditions */}
        <div className="mt-4 rounded-2xl">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">Terms & Conditions</h3>
          <label className="flex items-start gap-3 group cursor-pointer">
            <div className="relative flex items-center justify-center mt-0.5">
              <input
                type="checkbox"
                defaultChecked
                checked={Terms}
                onChange={(e) => handleTermsChange(e.target.checked)}
                className="peer w-5 h-5 text-[#E8252C] border-2 border-gray-300 rounded-md transition-all duration-200 appearance-none cursor-pointer
                          checked:bg-[#E8252C] checked:border-[#E8252C]"
              />
              <svg
                className="absolute w-5 h-5 text-white opacity-0 transition-opacity duration-200 pointer-events-none peer-checked:opacity-100"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
            </div>
            
            <div className="flex-1">
              <span className="text-gray-900 font-medium text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-200">
                I accept the{' '}
                <span className="text-[#E8252C] font-semibold hover:text-[#e04247] transition-colors duration-200 cursor-pointer underline">
                  terms and conditions
                </span>
                {' '}and understand that all payments are final and non-refundable.
              </span>
            </div>
          </label>

          <div className="mt-3">
            <div className="flex items-center gap-1 text-sm text-yellow-800">
              <h6 className="font-medium text-[#E8252C]">ចំណាំ: <span className="font-normal sm:font-medium text-xs text-gray-900">នៅពេលបង់ប្រាក់សូមប្រើប្រាស់ QR CODE ថ្មីសម្រាប់បង់ប្រាក់ ព្រោះ QR CODEដែលប្រើរួចមិនមានសុពលភាពទេ</span></h6>
            </div>
          </div>
        </div>
      </section>

      {Product && (
        <section className="bg-white px-3 py-2 max-w-5xl mx-auto w-full fixed z-40 bottom-0">
          <div className="flex flex-row items-center justify-between sm:justify-end gap-5">
            <div className="flex flex-col items-start sm:items-end">
              {!canBuy ? (
                <div className={`flex items-center gap-1 ${
                  !apiRes?.success === true ? '' :
                  !Product ? '' :
                  !Terms 
                }`}>
                  {!apiRes?.success === true ? (
                    <Icons.UserCheck className="w-3 h-3 text-gray-600" />
                  ) : !Product ? (
                    <Icons.Package className="w-3 h-3 text-gray-600" />
                  ) : !Terms ? (
                    <Icons.FileCheck className="w-3 h-3 text-gray-600" />
                  ) : (
                    <Icons.Lock className="w-3 h-3 text-gray-600" />
                  )}
                  <span className="text-[11px] font-medium whitespace-nowrap text-gray-700">
                    {!apiRes?.success === true ? 'Check ID to continue' :
                    !Product ? 'Select a product' :
                    !Terms ? 'Accept terms to continue' :
                    `Region not supported (${apiRes?.region})`}
                  </span>
                </div>
              ) : (
                null
              )}
              <div className="flex items-center gap-1">
                <div className="relative">
                  <div className="absolute inset-0 rounded-xl blur-sm opacity-30" />
                  <img
                    alt={Product?.name}
                    loading="lazy"
                    className="flex items-center justify-center w-4 h-4"
                    src={Product?.icon}
                  />
                </div>                  
                <div className="text-gray-900 font-semibold text-base">{Product?.title}</div>
              </div>
              
              <div className="flex gap-1 items-end">
                <span className="text-gray-900 font-semibold text-base">Total:</span>
                <span className="text-red-600 font-semibold text-base">${Product?.price}</span>
              </div>
            </div>
          
            <button
              onClick={handleBuyNow}
              disabled={!canBuy}
              className={`group relative flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 ${
                canBuy
                  ? "bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 hover:shadow-pink-500/50 hover:scale-105 cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed opacity-60"
              }`}
            >
              <Icons.ShieldCheck className="text-white w-5 h-5" />
              <span className="text-white hidden sm:inline">Buy Now</span>
              <span className="text-white sm:hidden">Buy</span>

              {canBuy && (
                <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}
            </button>
          </div> 
        </section>
      )}
    </div>
  )
}