import starter from "./starter.json";
import type {Product} from "./types";

// Sample listings are available only in the local development server.
export function developmentCatalogue(environment:string|undefined):Product[] {
  return environment==="development" ? starter as Product[] : [];
}
