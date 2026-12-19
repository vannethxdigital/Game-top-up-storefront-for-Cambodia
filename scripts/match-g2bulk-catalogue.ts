import { getFreeFireCatalogue as fetchCatalogue } from "@/lib/g2bulk";

export type MatchedCatalogueItem = {
  id: number;
  name: string;
  amount: number;
};

export async function getFreeFireCatalogue(): Promise<MatchedCatalogueItem[]> {
  const token = process.env.G2BULK_TOKEN || "";
  if (!token) {
    throw new Error("G2BULK_TOKEN not configured");
  }
  return fetchCatalogue(token);
}
