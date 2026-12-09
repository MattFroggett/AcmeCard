import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileQuoteBar } from "@/components/ui";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileQuoteBar />
    </>
  );
}
