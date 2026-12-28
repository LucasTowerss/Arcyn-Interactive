import { Signed } from "@/components/account/Signed";
import { PageHead } from "@/components/ui/PageHead";
import { pageMetadata } from "@/lib/seo";

export const metadata = { ...pageMetadata({ title: "Signed in", description: "Your ARCYN account is confirmed.", path: "/account/signed" }), robots: { index: false } };

export default function SignedPage() {
  return (
    <>
      <PageHead title="WELCOME" />
      <div className="shell max-w-3xl py-16 md:py-24">
        <Signed />
      </div>
    </>
  );
}
