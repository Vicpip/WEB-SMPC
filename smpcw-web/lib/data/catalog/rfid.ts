import type { ProductSeries } from "@/lib/types/catalog";
import tc22r from "@/data/productos/rfid/tc22r.json";
import rfd40 from "@/data/productos/rfid/rfd40.json";
import fxr90 from "@/data/productos/rfid/fxr90.json";
import fx7500 from "@/data/productos/rfid/fx7500.json";
import atr7000 from "@/data/productos/rfid/atr7000.json";

const rfid: ProductSeries[] = [tc22r, rfd40, fxr90, fx7500, atr7000] as ProductSeries[];

export default rfid;
