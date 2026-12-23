import { resource } from './atlas/edition.js'

/** Reads a topic of this edition by id (src/atlas/resources.ts). */
export default async function resourceTopic(uri: string) {
  return resource(uri)
}
