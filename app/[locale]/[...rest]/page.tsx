import { notFound } from "next/navigation";

/** Unknown paths open the not-found page of their language. */
export default function UnknownPathPage() {
  notFound();
}
