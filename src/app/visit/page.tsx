import { pageMeta } from "@/lib/pageMeta";
import Salon from "./Salon";
export const metadata = pageMeta(
  "/visit",
  "The salon",
  "A house after dark. Choose a window and follow the music.",
  "/images/atlas/khayali-atlas-house.webp",
);
export default function Visit() {
  return <Salon />;
}
