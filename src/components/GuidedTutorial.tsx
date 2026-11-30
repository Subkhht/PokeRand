import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { GuidedTutorialTip } from '../game/guidedTutorial'
import type { Language } from '../game/i18n'

interface GuidedTutorialProps {
  tip: GuidedTutorialTip
  language: Language
  isFinal?: boolean
  onFinish: () => void
}

export function GuidedTutorial({ tip, language, isFinal = false, onFinish }: GuidedTutorialProps) {
  const en = language === 'en'
  const [rects, setRects] = useState<DOMRect[]>([])

  useEffect(() => {
    if (tip.anchors.length === 0) {
      setRects([])
      return
    }
    const update = (): void => {
      setRects(tip.anchors
        .map(anchor => document.querySelector(`[data-tutorial="${anchor}"]`))
        .filter((el): el is Element => Boolean(el))
        .map(el => el.getBoundingClientRect())
        .filter(rect => rect.width > 0 && rect.height > 0))
    }
    update()
    const first = window.setTimeout(update, 80)
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => {
      window.clearTimeout(first)
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
    }
  }, [tip])

  return createPortal(
    <>
      {rects.map((rect, index) => (
        <div
          key={index}
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: Math.max(4, rect.left - 6),
            top: Math.max(4, rect.top - 6),
            width: Math.min(window.innerWidth - 8, rect.width + 12),
            height: Math.min(window.innerHeight - 8, rect.height + 12),
            border: '2px solid #60a5fa',
            borderRadius: '14px',
            boxShadow: '0 0 0 3px rgba(96,165,250,0.22), 0 0 24px rgba(96,165,250,0.5)',
            pointerEvents: 'none',
            zIndex: 9998,
            transition: 'left 0.18s ease, top 0.18s ease, width 0.18s ease, height 0.18s ease',
          }}
        />
      ))}

      <div
        role="dialog"
        aria-live="polite"
        style={{
          position: 'fixed',
          left: '50%',
          top: '4.6rem',
          transform: 'translateX(-50%)',
          width: 'min(580px, calc(100vw - 2rem))',
          maxHeight: '45vh',
          overflowY: 'auto',
          zIndex: 9999,
          padding: '1rem 1.1rem',
          borderRadius: '12px',
          border: '2px solid #60a5fa',
          background: 'linear-gradient(180deg, #142033, #0b1120)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.55), 0 0 24px rgba(96,165,250,0.22)',
          color: '#f3f1ff',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.4rem' }}>
          <strong style={{ color: '#93c5fd', fontSize: '0.92rem' }}>🎓 {tip.title[language]}</strong>
          <button className="tiny-btn" type="button" onClick={onFinish} style={{ color: '#9b98cf', fontSize: '0.68rem', padding: '1px 6px' }}>
            {en ? 'Skip tutorial' : 'Saltar tutorial'}
          </button>
        </div>
        <p style={{ margin: '0 0 0.5rem', color: '#d9d6f2', fontSize: '0.82rem', lineHeight: 1.5 }}>
          {tip.body[language]}
        </p>
        <p style={{ margin: 0, color: '#fca5a5', fontSize: '0.7rem', lineHeight: 1.4 }}>
          {en ? 'Tutorial mode: no PokéCoins or achievements are earned.' : 'Modo tutorial: no se obtienen PokéCoins ni logros.'}
        </p>
        {isFinal && (
          <button className="cta" type="button" onClick={onFinish} style={{ marginTop: '0.75rem', width: '100%', background: '#60a5fa', color: '#0b1120' }}>
            {en ? 'Finish tutorial' : 'Terminar tutorial'}
          </button>
        )}
      </div>
    </>,
    document.body,
  )
}
