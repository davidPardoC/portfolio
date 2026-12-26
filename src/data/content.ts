import { getCollection } from 'astro:content';
import { consultingPath } from './consulting';

export const guidesPath = '/guias/';
export const servicePath = (id: string) => `${consultingPath}${id}/`;
export const guidePath = (id: string) => `${guidesPath}${id}/`;

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export const getServices = async () => (await getCollection('servicios')).sort(byOrder);
export const getGuides = async () => (await getCollection('guias')).sort(byOrder);
