import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { return ["","/speisekarte","/ueber-uns","/galerie","/kontakt","/reservierung","/impressum","/datenschutz"].map((path)=>({url:`https://luciano-demo.local${path}`,lastModified:new Date("2026-07-10"),changeFrequency:path==="/speisekarte"?"weekly":"monthly",priority:path===""?1:path==="/reservierung"?.9:.7})); }
