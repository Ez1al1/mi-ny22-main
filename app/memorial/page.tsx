import { redirect } from "next/navigation";

// /memorial → /find-a-grave (lookups should go through search)
export default function MemorialIndex() {
  redirect("/find-a-grave");
}
