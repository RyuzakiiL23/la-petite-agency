export interface WorkImages {
  hero: string;
  challenge: string[];
  work: string[];
  result: string[];
}

export interface WorkItem {
  title: string;
  page: string;
  "The challenge": string;
  "The work": string;
  "The result": string;
  image: WorkImages;
}

export interface Works {
  designs: WorkItem[];
  websites: WorkItem[];
  branding: WorkItem[];
}
