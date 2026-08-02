import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="mx-auto max-w-5xl px-6 py-20">

        <h1 className="text-5xl font-bold">
          Contact Us
        </h1>

        <div className="mt-10 space-y-4">

          <p>
            📍 Addis Ababa, Ethiopia
          </p>

          <p>
            ☎ +251 900 000 000
          </p>

          <p>
            ✉ info@tablihotel.com
          </p>

        </div>

      </main>

      <Footer />
    </>
  );
}