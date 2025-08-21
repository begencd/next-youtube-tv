import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import Image from "next/image";
// import { SiGmail, SiInstagram, SiTiktok } from "react-icons/si";
import { TfiHelpAlt } from "react-icons/tfi";
import FooterSosialMedia from "./FooterSosialMedia";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer>
      <div className="max-w-[90rem] w-full mx-auto px-8 md:px-16 min-[90rem]:px-4 py-4 sm:py-8 xl:py-10">
        <div className="flex flex-col">
          <div className="flex items-center flex-col gap-4 sm:flex-row justify-between">
            <div className="flex items-center gap-x-4">
              <h4 className="font-bold xl:text-xl sm:text-lg text-base">
                {t("sosialMedya")}:
              </h4>
              <div className="flex items gap-x-4">
                <FooterSosialMedia />
                {/* <a href="#">
                  <SiInstagram className="w-6 h-6" />
                </a>
                <a href="#">
                  <SiTiktok className="w-6 h-6" />
                </a>
                <a href="#">
                  <SiGmail className="w-6 h-6" />
                </a> */}
              </div>
            </div>
            <div className="font-medium xl:text-lg text-base">
              &copy; {t("copyright")}:
            </div>
          </div>
          <hr className="my-4 sm:my-6 xl:my-8 border-[1.5px]" />
        </div>
        <div className="flex items-center justify-between min-[90rem]:px-0 ">
          <Link href="/" className="text-2xl font-bold text-primary">
            <Image src="/alemtvlogo.png" width={100} height={60} alt="logo" />
          </Link>
          <div className="flex items-center gap-3">
            <TfiHelpAlt className="w-4 h-4" />
            <span>{t("help")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
