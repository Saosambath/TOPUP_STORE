//src/components/Game.jsx
const games = [
  { gid: 1, game: "shell", title: "Shell Top Up", icon: "https://downloadr2.apkmirror.com/wp-content/uploads/2024/05/42/6632d219632fb_com.mobile.legends.png", badge: false },
  { gid: 2, game: "freefire", title: "Free Fire", icon: "https://i.pinimg.com/736x/20/35/79/203579c9624624c2b16771f3ec91bf9a.jpg", badge: true },
  { gid: 3, game: "cod", title: "Call of Duty", icon: "https://i.imgur.com/Rdmsom3.png", badge: true },
  { gid: 4, game: "df", title: "Delta Force", icon: "https://i.pinimg.com/736x/94/76/bb/9476bb2a4d3910f6c63819d27abd24ef.jpg", badge: true },
  { gid: 5, game: "hok", title: "HOK", icon: "https://i.pinimg.com/736x/34/66/03/346603fe9ff5b071463b03e550dac76a.jpg", badge: true },
  { gid: 6, game: "pubg", title: "PUBG", icon: "https://upload.wikimedia.org/wikipedia/en/thumb/4/44/PlayerUnknown%27s_Battlegrounds_Mobile.webp/180px-PlayerUnknown%27s_Battlegrounds_Mobile.webp.png", badge: true },
  { gid: 7, game: "gu", title: "Garena Undawn", icon: "https://downloadr2.apkmirror.com/wp-content/uploads/2024/05/42/6632d219632fb_com.mobile.legends.png", badge: true },
  { gid: 8, game: "sd", title: "Speed Drifters", icon: "https://downloadr2.apkmirror.com/wp-content/uploads/2024/05/42/6632d219632fb_com.mobile.legends.png", badge: true },
]

export default function Game() {
  return (
    <section className="">
      <h2 className="text-[18px] font-bold text-[#28292F] font-metropolis mb-6">Game Selection</h2>
      <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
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
  )
}
