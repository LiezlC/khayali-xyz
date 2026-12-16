"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function SalonLink({className}: {className?: string}) {
  const path = usePathname();
  const [href,setHref] = useState("/visit");
  useEffect(() => {
    try {
      const spot = sessionStorage.getItem("kh-salon-spot");
      if (spot && ["grounds","terrace","windows","chimes","stoep"].includes(spot)) {
        setHref("/visit#" + spot);
      }
    } catch {}
  }, [path]);
  const home = path === "/" || path === "/visit";
  return <a href={home ? "/visit" : href} className={className}>
    {home ? "✦ Salon" : "← Back to salon"}
  </a>;
}
