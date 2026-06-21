import type { Metadata } from "next";
import SplashClient from "./SplashClient";

export const metadata: Metadata = {
  title: "Viatolea — Welcome",
  description: "Your path to dietary wellness starts here.",
};

export default function SplashPage() {
  return <SplashClient />;
}
