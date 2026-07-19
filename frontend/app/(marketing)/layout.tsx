import { Navbar1 } from "@/components/navbar1";
import { Footer2 } from "@/components/footer2";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar1 />
      <main className="flex w-full flex-col">{children}</main>
      <Footer2 />
    </>
  );
}
