import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

const VIDEO_ID = 'rtOvBOTyX00' // Christina Perri - A Thousand Years (official video)

const MusicPlayer = forwardRef(function MusicPlayer(_, ref) {
  const containerRef = useRef(null)
  const playerRef = useRef(null)
  const apiReadyRef = useRef(false)
  const isMutedRef = useRef(true)
  const pendingWantsPlayRef = useRef(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [unavailable, setUnavailable] = useState(false)

  function unmuteNow() {
    isMutedRef.current = false
    playerRef.current.unMute()
    playerRef.current.playVideo()
    setIsPlaying(true)
  }

  function ensureSongPlaying() {
    if (unavailable) return
    if (!apiReadyRef.current) {
      pendingWantsPlayRef.current = true
      setIsPlaying(true)
      return
    }
    if (isMutedRef.current) {
      unmuteNow()
    } else if (!isPlaying) {
      playerRef.current.playVideo()
      setIsPlaying(true)
    }
  }

  useImperativeHandle(ref, () => ({ ensureSongPlaying }))

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!apiReadyRef.current) setUnavailable(true)
    }, 6000)

    function createPlayer() {
      if (playerRef.current) return // already created — StrictMode ran this twice, skip
      playerRef.current = new window.YT.Player(containerRef.current, {
        height: '2',
        width: '2',
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: VIDEO_ID,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: (e) => {
            clearTimeout(timeout)
            apiReadyRef.current = true
            e.target.mute()
            e.target.playVideo()
            setIsPlaying(true)
            if (pendingWantsPlayRef.current === true) {
              unmuteNow()
            } else if (pendingWantsPlayRef.current === false) {
              playerRef.current.pauseVideo()
              setIsPlaying(false)
            }
            pendingWantsPlayRef.current = null
          },
        },
      })
    }

    if (window.YT && window.YT.Player) {
      createPlayer()
    } else {
      if (!document.getElementById('youtube-iframe-api-script')) {
        const tag = document.createElement('script')
        tag.id = 'youtube-iframe-api-script'
        tag.src = 'https://www.youtube.com/iframe_api'
        document.body.appendChild(tag)
      }
      window.onYouTubeIframeAPIReady = createPlayer
    }

    function unmuteOnFirstInteraction() {
      if (!apiReadyRef.current) return
      if (isMutedRef.current) unmuteNow()
    }
    const events = ['click', 'touchstart', 'keydown', 'scroll']
    events.forEach((evt) =>
      document.addEventListener(evt, unmuteOnFirstInteraction, { once: true, passive: true })
    )

    return () => {
      clearTimeout(timeout)
      events.forEach((evt) => document.removeEventListener(evt, unmuteOnFirstInteraction))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleToggleClick() {
    if (unavailable) return
    if (!apiReadyRef.current) {
      pendingWantsPlayRef.current = true
      setIsPlaying(true)
      return
    }
    if (isMutedRef.current) {
      unmuteNow()
      return
    }
    if (isPlaying) {
      playerRef.current.pauseVideo()
      setIsPlaying(false)
    } else {
      playerRef.current.playVideo()
      setIsPlaying(true)
    }
  }

  return (
    <>
      <div
        style={{ position: 'fixed', top: 0, left: 0, width: 2, height: 2, opacity: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}
      >
        <div ref={containerRef} />
      </div>

      <div
        role="button"
        tabIndex={0}
        aria-label={isPlaying ? 'Pause background song' : 'Play background song'}
        onClick={handleToggleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleToggleClick()
          }
        }}
        className={`fixed bottom-5 right-5 z-50 w-13 h-13 rounded-full bg-card border border-twine shadow-lg flex items-center justify-center cursor-pointer transition-transform hover:scale-105 ${unavailable ? 'opacity-40 cursor-not-allowed' : ''}`}
        style={{ width: 52, height: 52 }}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-terracotta"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-terracotta"><path d="M8 5v14l11-7z" /></svg>
        )}
      </div>

      <div className="voice-hint fixed bottom-8 right-20 z-50 bg-card border border-twine px-3 py-1.5 rounded-full font-kalam text-sm text-ink shadow pointer-events-none opacity-0">
        tap for sound
      </div>
    </>
  )
})

export default MusicPlayer
