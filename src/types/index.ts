export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  author: string;
  date: string; // ISO 8601 format
  categorySlug: string;
  image: string; // Corresponds to ID in placeholder-images.json
  excerpt: string;
  content: string; // Can be markdown or plain text
};

export type PlaceholderImage = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};
