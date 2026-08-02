import { redirect } from "next/navigation";

import Header from "@/components/public/Header";
import Hero from "@/components/public/Hero";
import Footer from "@/components/public/Footer";

export default function HomePage() {
  return (
    <>
      <Header />

      <Hero />

      <Footer />
    </>
  );
}