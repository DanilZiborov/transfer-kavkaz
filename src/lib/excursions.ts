import { getCollection } from 'astro:content';

export async function getExcursions() {
  const excursions = await getCollection('excursions');
  return excursions.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}
