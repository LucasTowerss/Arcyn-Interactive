import { Download, Smartphone } from "lucide-react";
import type { Product } from "@/content/types";
import { androidHref, downloadable, downloadableAndroid, downloadHref } from "@/lib/catalog";
import { STATUS } from "@/content/types";
import { Button, buttonClass } from "./Button";

/** Downloads the newest installer. Without one it is a disabled button, never a dead link. */
export function DownloadButton({ product, size = "md", className }: { product: Product; size?: "md" | "lg"; className?: string }) {
  const release = downloadable(product);
  if (!release)
    return (
      <Button disabled size={size} className={className}>
        {product.status === "in-development" ? STATUS["in-development"].label : STATUS["coming-soon"].label}
        <span className="sr-only">: {product.name} can’t be downloaded yet</span>
      </Button>
    );
  return (
    <a href={downloadHref(product)} className={buttonClass("primary", size, className)}>
      <Download aria-hidden="true" /> Download for {release.installer.platform}
      <span className="sr-only">: {product.name} {release.version}</span>
    </a>
  );
}

/** The version for phones, where there is one. */
export function AndroidButton({ product, size = "md", className }: { product: Product; size?: "md" | "lg"; className?: string }) {
  const release = downloadableAndroid(product);
  if (!release) return null;
  return (
    <a href={androidHref(product)} className={buttonClass("secondary", size, className)}>
      <Smartphone aria-hidden="true" /> Download for Android
      <span className="sr-only">: {product.name} {release.version}</span>
    </a>
  );
}
