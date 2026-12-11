import { notFound } from "next/navigation";

/* Unknown addresses resolve inside the studio layout, so the 404 page receives the
   studio stylesheet, header and footer. The root not-found.tsx alone only preloads that CSS. */
export default function MissingPage() {
  notFound();
}
