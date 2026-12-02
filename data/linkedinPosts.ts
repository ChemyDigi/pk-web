import storedPosts from "./linkedinPosts.json";

/** Post as rendered by the "Latest Insights" carousel. */
export interface LinkedInPost {
  postUrl: string;
  text: string;
  tags: string[];
  /** Path under /public, or an absolute URL. Empty when the post has no image. */
  image: string;
  alt: string;
  isVideo?: boolean;
}

export const linkedInPosts: LinkedInPost[] = storedPosts;
