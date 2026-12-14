'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { GOOGLE_ADS_ID, trackConversion } from '@/lib/google-tag'

export default function GoogleTag() {
  // One listener for the whole site: catches every Call and WhatsApp link
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.('a[href]')
      const href = link?.getAttribute('href') ?? ''

      // The quote form counts its own send, so it opts out here
      if (link?.hasAttribute('data-no-track')) return

      if (href.startsWith('tel:')) trackConversion('call')
      else if (href.startsWith('https://wa.me/')) trackConversion('whatsapp')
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
