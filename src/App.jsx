import { useRef } from 'react'
import HeroPhotos from './components/HeroPhotos.jsx'
import HeroText from './components/HeroText.jsx'
import WallOfGratitude from './components/WallOfGratitude.jsx'
import Closing from './components/Closing.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'

export default function App() {
  const musicRef = useRef(null)

  return (
    <div className="font-slab text-ink leading-relaxed overflow-x-hidden">
      <MusicPlayer ref={musicRef} />
      <HeroPhotos />
      <HeroText />
      <WallOfGratitude onCardInteract={() => musicRef.current?.ensureSongPlaying()} />
      <Closing />
    </div>
  )
}
