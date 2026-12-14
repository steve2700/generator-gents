'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { CONVERSION_LABELS, GOOGLE_ADS_ID } from '@/lib/google-tag'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export default function GoogleTag() {
  // One listener for the whole site: catches every Call and WhatsApp link
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.('a[href]')
      const href = link?.getAttribute('href') ?? ''

      const type = href.startsWith('tel:')
        ? 'call'
        : href.startsWith('https://wa.me/')
          ? 'whatsapp'
          : null
      if (!type) return

      window.gtag?.('event', `${type}_click`, { page_path: window.location.pathname })

      const label = CONVERSION_LABELS[type]
      if (label) {
        window.gtag?.('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${label}` })
      }
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [])

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GOOGLE_ADS_ID}');
        `}
      </Script>
    </>
  )
}
