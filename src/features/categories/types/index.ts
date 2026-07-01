export type CategoryListItem = {
  id: string;
  name: string;
  handle: string;
  parentId: string | null;
  parent: { id: string; name: string } | null;
  createdAt: string;
  updatedAt: string;
  _count: { children: number; products: number };
};

export type CategoryDetail = {
  id: string;
  name: string;
  handle: string;
  parentId: string | null;
  parent: { id: string; name: string; handle: string } | null;
  children: { id: string; name: string; handle: string }[];
  _count: { products: number };
  createdAt: string;
  updatedAt: string;
};

export type CreateCategoryData = {
  name: string;
  handle: string;
  parentId?: string;
};

export type UpdateCategoryData = Partial<CreateCategoryData>;
