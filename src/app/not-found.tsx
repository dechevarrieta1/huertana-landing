import Image from "next/image";
import Link from "next/link";
import { Header } from "@/features/landing/components/Header";
import { Footer } from "@/features/landing/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#FBF7EB] py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#CCBFA4] bg-[#FFFDF8] p-3 shadow-xs">
            <Image
              src="/images/huertana-isologo.png"
              alt="Isotipo oficial de Huertana"
              width={600}
              height={800}
              className="h-full w-auto object-contain"
            />
          </div>

          <span className="mt-6 inline-block font-ui text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B773C]">
            Error 404
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-normal text-[#1B1B1B]">
            No encontramos esa página
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#1B1B1B]/75">
            El enlace que visitaste puede haber cambiado o no estar disponible.
            Podés volver al inicio o explorar nuestras líneas artesanales.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-[#C09B5D] px-6 py-3 font-ui text-xs font-bold uppercase tracking-[0.1em] text-[#1B1B1B] shadow-xs transition-colors hover:bg-[#AD874A]"
            >
              Volver al inicio
            </Link>
            <Link
              href="/#productos"
              className="inline-flex items-center justify-center rounded-full border border-[#CCBFA4] bg-[#FFFDF8] px-6 py-3 font-ui text-xs font-bold uppercase tracking-[0.1em] text-[#1B1B1B] transition-colors hover:border-[#C09B5D]"
            >
              Ver nuestros productos →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
