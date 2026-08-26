import type { ProductSeries } from "@/lib/types/catalog";
import tc701 from "@/data/productos/handhelds/tc701.json";
import tc501 from "@/data/productos/handhelds/tc501.json";
import mc3300x from "@/data/productos/handhelds/mc3300x.json";

const handhelds: ProductSeries[] = [tc701, tc501, mc3300x] as ProductSeries[];

export default handhelds;
