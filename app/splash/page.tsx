import type { Metadata } from "next";
import SplashClient from "./SplashClient";

export const metadata: Metadata = {
  title: "Viatolea — Welcome",
  description: "",
};

export default function SplashPage() {
  return <SplashClient />;
}
