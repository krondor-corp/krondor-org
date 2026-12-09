import type { Metadata } from "next";
import { DesignKit } from "./design-kit";
import { kitFontClasses, monoFonts, sansFonts, serifFonts } from "./fonts";

export const metadata: Metadata = {
  title: "Design Kit",
  robots: { index: false, follow: false },
};

export default function DesignKitPage() {
  return (
    <div className={kitFontClasses}>
      <DesignKit sans={sansFonts} serif={serifFonts} mono={monoFonts} />
    </div>
  );
}
