import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { PlayIcon } from './icons'
import { getYoutubeId } from '../../utils/youtube'
import styles from './VideoPlayer.module.css'

type VideoPlayerProps = {
  src: string
  initialSeconds?: number
  onProgress?: (seconds: number) => void
  onEnded?: (seconds: number) => void
}

const REPORT_EVERY_SECONDS = 10

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '00:00'
  const minutes = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function VideoPlayer({ src, initialSeconds = 0, onProgress, onEnded }: VideoPlayerProps) {
  const youtubeId = getYoutubeId(src)
  const videoRef = useRef<HTMLVideoElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !initialSeconds) return

    function seekToInitialSeconds() {
      if (video && initialSeconds < video.duration) {
        video.currentTime = initialSeconds
      }
    }
    video.addEventListener('loadedmetadata', seekToInitialSeconds)
    return () => video.removeEventListener('loadedmetadata', seekToInitialSeconds)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src])

  function togglePlay() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play()
    } else {
      video.pause()
    }
  }

  function handleSeek(event: MouseEvent<HTMLDivElement>) {
    const video = videoRef.current
    const track = trackRef.current
    if (!video || !track || !duration) return
    const rect = track.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    video.currentTime = ratio * duration
  }

  const percent = duration ? (currentTime / duration) * 100 : 0

  const lastReportedRef = useRef(initialSeconds)
  function handleTimeUpdate(seconds: number) {
    setCurrentTime(seconds)
    if (Math.abs(seconds - lastReportedRef.current) >= REPORT_EVERY_SECONDS) {
      lastReportedRef.current = seconds
      onProgress?.(Math.floor(seconds))
    }
  }

  if (youtubeId) {
    return (
      <div className={styles.player}>
        <iframe
          className={styles.video}
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
          title="Vídeo da aula"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <div className={styles.player}>
      <video
        ref={videoRef}
        className={styles.video}
        src={src}
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => handleTimeUpdate(event.currentTarget.currentTime)}
        onEnded={(event) => onEnded?.(Math.floor(event.currentTarget.duration))}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
      />

      <span className={styles.progressBadge}>{Math.round(percent)}% concluído</span>

      {!playing && (
        <button type="button" className={styles.playButton} onClick={togglePlay} aria-label="Reproduzir">
          <PlayIcon />
        </button>
      )}

      <div className={styles.controls}>
        <div className={styles.seekTrack} ref={trackRef} onClick={handleSeek}>
          <div className={styles.seekFill} style={{ width: `${percent}%` }} />
        </div>
        <div className={styles.timeRow}>
          <span className={styles.time}>{formatTime(currentTime)}</span>
          <span className={styles.time}>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  )
}
