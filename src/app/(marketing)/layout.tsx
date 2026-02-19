import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { StickyCta } from "@/components/marketing/sticky-cta";
import { PageLoader } from "@/components/shared/page-loader";
import { CursorGlow } from "@/components/shared/cursor-glow";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PageLoader />
      <CursorGlow />
      <Navbar />
      {children}
      <Footer />
      <StickyCta />
    </>
  );
}
