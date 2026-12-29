import { useNavigate } from "@solidjs/router";

/** `/` opens the ui page */
export default function Index() {
  useNavigate()("/ui", { replace: true });
  return null;
}
