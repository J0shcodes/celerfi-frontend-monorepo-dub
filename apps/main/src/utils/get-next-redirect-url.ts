export const getNextRedirectUrl = (): string | null => {
  const urlParams = new URLSearchParams(window.location.search)
  const next = urlParams.get("next")
  return next ? decodeURIComponent(next) : null
}
