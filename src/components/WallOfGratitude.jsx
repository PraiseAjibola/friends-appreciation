import friends from '../friends.js'
import PolaroidCard from './PolaroidCard.jsx'

export default function WallOfGratitude({ onCardInteract }) {
  return (
    <section className="relative px-8 pb-24 max-w-5xl mx-auto pt-4">
      <h2 className="text-center font-caveat font-bold text-ink text-[clamp(2.2rem,5vw,3rem)] mb-1">
        The wall of gratitude
      </h2>
      <p className="text-center text-inkSoft mb-14">
        Tap any polaroid to read the note on the back
      </p>

      <div className="h-[3px] rounded-full shadow-sm" style={{ background: '#A8895F' }} />

      <div className="grid gap-x-6 gap-y-14 mt-[-2px]"
           style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {friends.map((friend, i) => (
          <PolaroidCard key={friend.name} friend={friend} index={i} onInteract={onCardInteract} />
        ))}
      </div>
    </section>
  )
}
