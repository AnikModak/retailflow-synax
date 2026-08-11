import { type ClassValue, clsx } from "clsx";

/**
 * Merge class names with support for conditional classes
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format number to currency
 */
export const RETAIL_CURRENCY = "USD";

export function formatCurrency(value: number, currency = RETAIL_CURRENCY): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format number with commas
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

/**
 * Format percentage
 */
export function formatPercent(value: number, decimals = 1): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

/**
 * Calculate percentage change
 */
export function calculateChange(current: number, previous: number): number {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Truncate text to specified length
 */
export function truncate(text: string, length: number): string {
  return text.length > length ? `${text.substring(0, length)}...` : text;
}

/**
 * Format date to readable string
 */
export function formatDate(date: Date, format = "MMM dd, yyyy"): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

/**
 * Get status color utility
 */
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    "reorder-needed": "text-red-600 dark:text-red-400",
    "low-stock": "text-amber-600 dark:text-amber-400",
    optimal: "text-green-600 dark:text-green-400",
    success: "text-green-600 dark:text-green-400",
    warning: "text-amber-600 dark:text-amber-400",
    error: "text-red-600 dark:text-red-400",
    info: "text-blue-600 dark:text-blue-400",
  };
  return colors[status] || "text-neutral-600 dark:text-neutral-400";
}

/**
 * Get status background color utility
 */
export function getStatusBgColor(status: string): string {
  const colors: Record<string, string> = {
    "reorder-needed": "bg-red-100 dark:bg-red-950",
    "low-stock": "bg-amber-100 dark:bg-amber-950",
    optimal: "bg-green-100 dark:bg-green-950",
    success: "bg-green-100 dark:bg-green-950",
    warning: "bg-amber-100 dark:bg-amber-950",
    error: "bg-red-100 dark:bg-red-950",
    info: "bg-blue-100 dark:bg-blue-950",
  };
  return colors[status] || "bg-neutral-100 dark:bg-neutral-900";
}

/**
 * Delay function for async operations
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generate random ID
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}
