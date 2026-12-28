type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}

export function initializeGoogleAnalytics(measurementId: string | undefined) {
  if (!import.meta.env.PROD || !measurementId) {
    return
  }

  if (!/^G-[A-Z0-9]+$/i.test(measurementId)) {
    console.error('Invalid Google Analytics measurement ID. Expected a value like G-XXXXXXXXXX.')
    return
  }

  const scriptSelector = `script[data-ga-measurement-id="${measurementId}"]`
  if (document.querySelector(scriptSelector)) {
    return
  }

  const analyticsWindow = window as AnalyticsWindow
  const dataLayer = analyticsWindow.dataLayer ?? []
  const gtag = (...args: unknown[]) => dataLayer.push(args)
  analyticsWindow.dataLayer = dataLayer
  analyticsWindow.gtag = gtag
  gtag('js', new Date())
  gtag('config', measurementId)

  const script = document.createElement('script')
  script.async = true
  script.dataset.gaMeasurementId = measurementId
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.appendChild(script)
}
