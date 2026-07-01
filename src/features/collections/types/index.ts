export type CollectionListItem = {
  id: string;
  name: string;
  handle: string;
  description: string | null;
  thumbnail: string | null;
  createdAt: string;
  updatedAt: string;
  _count: { products: number };
};

// Detail response is identical to list item for collections
export type CollectionDetail = CollectionListItem;

export type CreateCollectionData = {
  name: string;
  handle: string;
  description?: string;
  thumbnail?: string;
};

export type UpdateCollectionData = Partial<CreateCollectionData>;
