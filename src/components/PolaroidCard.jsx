import { useState } from 'react'

export default function PolaroidCard({ friend, index, onInteract }) {
  const [flipped, setFlipped] = useState(false)
  const tilt = index % 2 === 0 ? '-4deg' : '3deg'
  const swayDelay = `${(index * 0.6) % 2.4}s`

  function handleClick() {
    setFlipped((f) => !f)
    onInteract?.()
  }

  const faceBaseStyle = {
    position: 'absolute',
    inset: 0,
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    borderRadius: 3,
  }

  return (
    <div className="flex flex-col items-center" style={{ perspective: '1200px' }}>
      {/* clothespin */}
      <div
        className="relative z-10 shadow"
        style={{
          width: 14,
          height: 20,
          marginBottom: -6,
          borderRadius: '3px 3px 5px 5px',
          background: 'linear-gradient(180deg, #D9CBA3, #B79E6B)',
        }}
      >
        <div
          className="absolute rounded-full"
          style={{
            left: '50%',
            top: '50%',
            width: 6,
            height: 6,
            background: '#8B6F42',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      <div
        className={`polaroid-card cursor-pointer ${flipped ? 'flipped' : ''}`}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 270,
          height: 430,
          '--tilt': tilt,
          '--sway-delay': swayDelay,
        }}
        onClick={handleClick}
      >
        {/* front */}
        <div
          style={{ ...faceBaseStyle, background: '#FDFBF3' }}
          className="p-2.5 pb-8 flex flex-col shadow-xl"
        >
          <div className="flex-1 rounded-sm overflow-hidden bg-gradient-to-br from-sage to-terracotta">
            <img src={friend.photo} alt={friend.name} className="w-full h-full object-cover" />
          </div>
          <p className="absolute bottom-2 left-0 right-0 text-center font-kalam text-ink text-lg">
            {friend.name}
          </p>
        </div>

        {/* back */}
        <div
          style={{ ...faceBaseStyle, background: '#E9DCBE', transform: 'rotateY(180deg)' }}
          className="scroll-thin border border-ink/20 p-5 shadow-xl overflow-y-auto"
        >
          <div className="font-kalam text-terracotta text-xs uppercase tracking-wide mb-2 sticky top-0">
            {friend.role}
          </div>
          <p className="font-kalam text-ink text-[0.86rem] leading-relaxed text-left">
            {friend.message}
          </p>
        </div>
      </div>

      <div className="text-center font-kalam text-inkSoft text-xs opacity-60 mt-2">
        tap me
      </div>
    </div>
  )
}
