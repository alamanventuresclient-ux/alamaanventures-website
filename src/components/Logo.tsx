import Image from "next/image";
import type { Lang } from "@/i18n";
import { site } from "@/site";

export function Logo({ lang, light = false }: { lang: Lang; light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image src="/logo.webp" alt="" width={48} height={48} priority className="size-12 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className={`text-[17px] font-extrabold tracking-[-0.02em] rtl:tracking-normal ${light ? "text-white" : "text-navy-900"}`}>
          {lang === "ar" ? site.nameAr : site.name}
        </span>
        {/* letter-spacing breaks Arabic joining, so only track the Latin line */}
        <span
          className={`text-[11px] font-semibold ${lang === "ar" ? "uppercase tracking-[0.18em]" : ""} ${light ? "text-gold-soft" : "text-gold"}`}
        >
          {lang === "ar" ? site.name : site.nameAr}
        </span>
      </span>
    </span>
  );
}
