export interface Adoption {
  id: string;
  createdAt: Date;
  status: 'active' | 'archived';
}
