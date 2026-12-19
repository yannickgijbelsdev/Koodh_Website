import { photos } from "@/lib/photos";
import Image from "next/image";
/** The header photo behind every page title: one and the same photo on every page. */
export default function PageBg(_: { src?: string }) {
  return <Image src={photos.header} alt="" fill sizes="100vw" quality={92} className="bg" priority />;
}
