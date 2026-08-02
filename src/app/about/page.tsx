import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className="mx-auto max-w-5xl px-6 py-20">

        <h1 className="text-5xl font-bold">
          About Tabli Hotel
        </h1>

        <p className="mt-8 text-lg leading-8 text-slate-600">
          Tabli Hotel is a modern business hotel designed to
          provide comfort, quality service, and an excellent
          hospitality experience.
        </p>

      </main>

      <Footer />
    </>
  );
}