// Node/Express + TypeScript crm API (build variant 2)

export interface Crm {
  id: number
  name: string
  tags?: string
}

const items: Crm[] = []
let seq = 0

export function all(): Crm[] {
  return items
}

export function add(name: string): Crm {
  const item: Crm = { id: ++seq, name }
  items.push(item)
  return item
}
