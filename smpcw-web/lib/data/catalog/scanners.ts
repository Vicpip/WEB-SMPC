import type { ProductSeries } from "@/lib/types/catalog";
import ds3600sr from "@/data/productos/scanners/ds3600-sr.json";
import ds3600dp from "@/data/productos/scanners/ds3600-dp.json";
import ds4600 from "@/data/productos/scanners/ds4600.json";
import sp72 from "@/data/productos/scanners/sp72.json";
import ds9900 from "@/data/productos/scanners/ds9900.json";

const scanners: ProductSeries[] = [
  ds3600sr,
  ds3600dp,
  ds4600,
  sp72,
  ds9900,
] as ProductSeries[];

export default scanners;
