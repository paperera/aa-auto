type TagManagerWindow = Window & { dataLayer?: unknown[] }

export function initializeGoogleTagManager(containerId: string | undefined) {
  if (!import.meta.env.PROD || !containerId) {
    return
  }

  if (!/^GTM-[A-Z0-9]+$/i.test(containerId)) {
    console.error('Invalid Google Tag Manager container ID. Expected a value like GTM-XXXXXXX.')
    return
  }

  const scriptSelector = `script[data-gtm-container-id="${containerId}"]`
  if (document.querySelector(scriptSelector)) {
    return
  }

  const tagManagerWindow = window as TagManagerWindow
  const dataLayer = tagManagerWindow.dataLayer ?? []
  tagManagerWindow.dataLayer = dataLayer
  dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })

  const script = document.createElement('script')
  script.async = true
  script.dataset.gtmContainerId = containerId
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`
  document.head.appendChild(script)
}
