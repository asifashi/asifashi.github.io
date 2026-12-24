export type Product = {
  id: string
  name: string
  kind: string
  url: string
  host: string
  stack: string
  points: string[]
  shot?: string
}
export type Job = { org: string; role: string; place: string; when: string; points: string[] }
export type SkillGroup = { k: string; v: string[] }
export type ArchNode = { t: string; s?: string }
export type ArchLayer = { title: string; nodes: ArchNode[] }
export type ArchSystem = { id: string; name: string; tag: string; summary: string; layers: ArchLayer[]; notes: string[] }
export type OpsItem = { title: string; text: string; stat?: string; statLabel?: string; chips: string[] }
