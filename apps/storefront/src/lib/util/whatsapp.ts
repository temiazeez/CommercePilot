export function validWhatsappNumber(value: string) {
  const number = value.trim()
  const digits = number.replace(/\D/g, "")
  return /^\+?[0-9\s()-]+$/.test(number) && digits.length >= 10 && digits.length <= 15
}
