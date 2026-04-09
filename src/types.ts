export interface Note {
  id: string;
  title: string;
  subject: string;
  category: string;
  description: string;
  downloadUrl: string;
}

export interface Tip {
  id: string;
  title: string;
  content: string;
  icon: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  image: string;
}
