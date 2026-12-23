import type { APIResponse } from "playwright";
import type { PageManager } from "./pageManager";

export async function recordApiResponse(
  pageManager: PageManager,
  response: APIResponse
): Promise<void> {
  pageManager.apiResponse = response;
  pageManager.apiResponseText = await response.text();
  try {
    pageManager.apiResponseBody = JSON.parse(pageManager.apiResponseText);
  } catch {
    pageManager.apiResponseBody = {};
  }
}
