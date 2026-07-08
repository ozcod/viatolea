import { redirect } from "next/navigation";

/**
 * Root index — sends the visitor to the Splash Screen.
 * Once onboarding is complete we'll switch this to look up the
 * user's profile in localStorage and route accordingly.
 */
export default function Home() {
  redirect("/welcome");
}
