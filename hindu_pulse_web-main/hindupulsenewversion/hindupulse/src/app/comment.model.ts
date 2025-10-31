// comment.model.ts
export interface Comment {
    articles: string;
    body: string;
    user: string;
    date?: Date;  
  }