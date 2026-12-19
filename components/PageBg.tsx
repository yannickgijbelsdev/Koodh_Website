import { photos } from "@/lib/photos";
import Image from "next/image";
/** Blurred photo behind a page title. */
export default function PageBg({ src = photos.home }: { src?: string }) {
  return <Image src={src} alt="" fill sizes="100vw" className="bg" priority />;
}
