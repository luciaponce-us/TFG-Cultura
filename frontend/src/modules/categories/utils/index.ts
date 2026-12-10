import type { Category, CategoryCreateRequest } from "../types";

export function toCategoryRequest(category: Category): CategoryCreateRequest {
  return {
    name: category.name,
    color: category.color,
  };
}
