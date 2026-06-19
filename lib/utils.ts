import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ecoyield.ai";

export const SITE_NAME = "EcoYield.ai";
export const SITE_TAGLINE = "The Key to Trusted, Intelligent, Accountable Infrastructure";
export const SITE_DESCRIPTION =
  "EcoYield.ai is an AI-powered operating system for large-scale poultry operations. Sense, predict, optimize, and verify every facility — autonomously.";
