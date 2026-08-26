import type { ProductSeries } from "@/lib/types/catalog";
import zt600 from "@/data/productos/impresoras/zt600.json";
import zt400 from "@/data/productos/impresoras/zt400.json";
import zt200 from "@/data/productos/impresoras/zt200.json";
import zd621 from "@/data/productos/impresoras/zd621.json";
import zd421 from "@/data/productos/impresoras/zd421.json";
import zq6 from "@/data/productos/impresoras/zq6.json";

const impresoras: ProductSeries[] = [
  zt600,
  zt400,
  zt200,
  zd621,
  zd421,
  zq6,
] as ProductSeries[];

export default impresoras;
