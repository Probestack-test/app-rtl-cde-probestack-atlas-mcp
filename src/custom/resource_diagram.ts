import { resource } from './atlas/edition.js'

/** Reads a diagram of this edition by id (src/atlas/resources.ts). */
export default async function resourceDiagram(uri: string) {
  return resource(uri)
}
