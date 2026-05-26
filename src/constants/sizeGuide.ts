export interface SizeRow {
  size: string
  age: string
  chest: string
  waist: string
  height: string
}

export const KIDS_TOPS_SIZES: SizeRow[] = [
  { size: 'S', age: '2–3Y', chest: '21–22"', waist: '20–21"', height: '34–37"' },
  { size: 'M', age: '4–5Y', chest: '23–24"', waist: '21–22"', height: '38–41"' },
  { size: 'L', age: '6–7Y', chest: '25–26"', waist: '22–23"', height: '42–47"' },
  { size: 'XL', age: '8–10Y', chest: '27–29"', waist: '24–25"', height: '48–55"' },
]

export const KIDS_BOTTOMS_SIZES: SizeRow[] = [
  { size: 'S', age: '2–3Y', chest: '—', waist: '20–21"', height: '34–37"' },
  { size: 'M', age: '4–5Y', chest: '—', waist: '21–22"', height: '38–41"' },
  { size: 'L', age: '6–7Y', chest: '—', waist: '22–23"', height: '42–47"' },
  { size: 'XL', age: '8–10Y', chest: '—', waist: '24–25"', height: '48–55"' },
]

export const BABY_SIZES: SizeRow[] = [
  { size: '0-3M', age: '0–3 mo', chest: '16–17"', waist: '16–17"', height: '20–24"' },
  { size: '3-6M', age: '3–6 mo', chest: '17–18"', waist: '17–18"', height: '24–27"' },
  { size: '6-12M', age: '6–12 mo', chest: '18–19"', waist: '18–19"', height: '27–30"' },
]
