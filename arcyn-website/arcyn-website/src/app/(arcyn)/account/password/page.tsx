import { NewPassword } from "@/components/account/NewPassword";
import { PageHead } from "@/components/ui/PageHead";
import { pageMetadata } from "@/lib/seo";

export const metadata = { ...pageMetadata({ title: "New password", description: "Choose a new password for your ARCYN account.", path: "/account/password" }), robots: { index: false } };

export default function Password() {
  return (
    <>
      <PageHead title="NEW PASSWORD" />
      <div className="shell max-w-3xl py-16 md:py-24">
        <NewPassword />
      </div>
    </>
  );
}
