import videosData from "@/content/videos.json";
import galleryData from "@/content/gallery.json";
import tracksData from "@/content/tracks.json";
import clientsData from "@/content/clients.json";
import servicesData from "@/content/services.json";

export type VideoItem = {
  id: string;
  title: string;
  caption: string;
  orientation: "portrait" | "landscape";
  kind: "file" | "embed";
  src: string;
  poster?: string;
  placeholder?: boolean;
};

export type GalleryItem = {
  id: string;
  title: string;
  alt: string;
  src: string;
  width: number;
  height: number;
  placeholder?: boolean;
};

export type TrackItem = {
  id: string;
  title: string;
  src: string;
  placeholder?: boolean;
};

export type ClientItem = {
  slug: string;
  name: string;
  placeholder?: boolean;
  summary: string;
  role: string;
  year: string;
  url: string;
  services: string[];
  challenge: string;
  approach: string;
  outcome: string;
};

export type ServiceItem = {
  id: string;
  name: string;
  summary: string;
  price: string;
  priceNote: string;
};

export const videos = videosData as VideoItem[];
export const gallery = galleryData as GalleryItem[];
export const tracks = tracksData as TrackItem[];
export const clients = clientsData as ClientItem[];
export const services = servicesData as ServiceItem[];

export function getClient(slug: string) {
  return clients.find((client) => client.slug === slug);
}

export function isPlaceholderClient(client: ClientItem) {
  if (client.placeholder) return true;
  const { placeholder: _flag, ...rest } = client;
  return JSON.stringify(rest).includes("[Placeholder]");
}
