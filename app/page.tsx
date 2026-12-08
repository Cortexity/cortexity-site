import type { Metadata } from "next";
import { Home } from "@/components/home/Home";

/** Home page: product-aware, no prices. The old founders page lives at /founders. */
export const metadata: Metadata = {
  title: { absolute: "Cortexity — Your app’s first version, working in 21 days." },
  description:
    "iPhone, Android and web apps, built by the founder himself. One fixed price, 100% satisfaction guaranteed, and you own the code.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <Home />;
}
