export function maskEmail(email: string): string {
  const [name, domain] = email.split("@")
  const visibleChars = Math.min(3, name.length - 1)
  const maskedName =
    name.slice(0, visibleChars) + "*".repeat(name.length - visibleChars)
  return `${maskedName}@${domain}`
}
