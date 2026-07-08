import type { Metadata } from "next";
import WelcomeClient from "./WelcomeClient";

export const metadata: Metadata = {
  title: "Viatolea — Welcome",
  description: "Begin your 14-day journey to dietary wellness.",
};

export default function WelcomePage() {
  return <WelcomeClient />;
}
