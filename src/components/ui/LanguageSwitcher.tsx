"use client";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/routing";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import useAppStore from "@/lib/stores/AppStore";
import { Globe } from "lucide-react";
import { Button } from "./button";

export default function LanguageSwitcher() {
  const t = useTranslations("LanguageSwitcher");
  const { activeLanguage, setLanguage } = useAppStore();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const languages = [
    { code: "en", name: "English" },
    { code: "tk", name: "Türkmen" },
    { code: "ru", name: "Русский" },
    { code: "tr", name: "Türkçe" },
  ];

  const handleLanguageChange = (newLocale: string) => {
    startTransition(() => {
      setLanguage(newLocale);
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <Popover>
      <PopoverTrigger disabled={isPending} asChild>
        <Button
          variant="ghost"
          size={"sm"}
          className="flex items-center space-x-2"
        >
          <Globe className="w-5 h-5" />
          <span className="uppercase">{activeLanguage || locale}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-30 text-foreground">
        <div className="flex flex-col gap-1">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant={"ghost"}
              onClick={() => handleLanguageChange(lang.code)}
              className={`w-full justify-start text-sm capitalize ${
                lang.code === activeLanguage ? "text-text-primary" : ""
              }`}
              size={"sm"}
            >
              {lang.name}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
