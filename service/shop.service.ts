import { ApiResponse, ICatalogItem, ICategory } from "@/types/shop.types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ||  "http://localhost:5000/api/v1";
const DEFAULT_TIMEOUT_MS = 8000;

 
export interface ServiceResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
  statusCode?: number;
}
const reportDiagnostic = (context: string, message: string, details?: unknown) => {
  if (process.env.NODE_ENV !== "development") return;
  let formatted = "";
  if (details instanceof Error) {
    formatted = details.stack ?? details.message;
  } else if (details !== undefined) {
    try {
      formatted = JSON.stringify(details, null, 2);
    } catch {
      formatted = String(details); 
    }
  }
  console.error(
    `Service Diagnostic Error:\n` +
      `  Context: ${context}\n` +
      `  Message: ${message}` +
      (formatted ? `\n  Details: ${formatted}` : "")
  );
};


async function resilientFetch<T>(
  endpoint: string,
  options?: RequestInit & { revalidate?: number }
): Promise<ServiceResponse<T>> {
  const url = `${BASE_URL}${endpoint}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      next: {
        revalidate: options?.revalidate ?? 60,
      },
    });
    clearTimeout(timeoutId);
    if (!res.ok) {
      reportDiagnostic("resilientFetch", `HTTP Error ${res.status} from ${endpoint}`);
      return {
        success: false,
        data: null,
        error: `Failed to load data (Status: ${res.status})`,
        statusCode: res.status,
      };
    }
    const json: ApiResponse<T> = await res.json();
    return {
      success: true,
      data: json.data,
      error: null,
      statusCode: res.status,
    };
  } catch (err: unknown) {
    clearTimeout(timeoutId);
    if (err instanceof Error && err.name === "AbortError") {
      reportDiagnostic("resilientFetch", `Request timed out after ${DEFAULT_TIMEOUT_MS}ms: ${endpoint}`);
      return {
        success: false,
        data: null,
        error: "Request timed out. Please check your connection.",
        statusCode: 408,
      };
    }
    reportDiagnostic("resilientFetch", `Network or Fetch exception on ${endpoint}`, err);
    return {
      success: false,
      data: null,
      error: "Unable to reach the server. Please try again later.",
      statusCode: 503,
    };
  }
}

export async function getAllCategories(): Promise<ServiceResponse<ICategory[]>> {
  const result = await resilientFetch<ICategory[]>("/categories", {
    revalidate: 60,
  });
  return {
    ...result,
    data: result.data || (result.success ? [] : null),
  };
}
export async function getCategoryBySlug(slug: string): Promise<ServiceResponse<ICategory>> {
  return resilientFetch<ICategory>(`/categories/${slug}`, {
    revalidate: 60,
  });
}
export async function getCategoryWithItems(slug: string): Promise<ServiceResponse<ICategory>> {
  return resilientFetch<ICategory>(`/categories/${slug}/items`, {
    revalidate: 30,
  });
}
export async function getCatalogItemById(id: string): Promise<ServiceResponse<ICatalogItem>> {
  return resilientFetch<ICatalogItem>(`/catalog-items/${id}`, {
    revalidate: 60,
  });
}