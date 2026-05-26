export interface IMeal {
  id:          string;
  name:        string;
  description: string;
  price:       number;
  image?:      string;
  isAvailable: boolean;
  categoryId?: string;
  providerId:  string;
  createdAt:   Date;
  updatedAt:   Date;
}

export interface IMealCreate {
  name:        string;
  description: string;
  price:       number;
  image?:      string;
  isAvailable?: boolean;
  category:    string;
  providerId?: string;
}