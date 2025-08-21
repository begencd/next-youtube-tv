import { useTranslations } from "next-intl";
import { Button } from "./button";
import { Download } from "lucide-react";

interface ApkDownloadProps {
  url: string;
  className?: string;
}

export default function ApkDownload({ url, className = "" }: ApkDownloadProps) {
  const t = useTranslations("ApkDownload");
  return (
    <Button
      variant="ghost"
      size="sm"
      asChild
      aria-label={t("downloadApk")}
      title={t("downloadApk")}
      className={className}
    >
      <a
        href={url}
        download="Alemtv.apk"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-text-primary"
      >
        <Download className="h-5 w-5" />
        {t("download")}
      </a>
    </Button>
  );
}
