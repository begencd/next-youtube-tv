import OnlinePaymentForm from "@/components/ui/OnlinePaymentForm";
import Image from "next/image";

export default function OnlinePaymentPage() {
  return (
    <div className="xl:h-[calc(100dvh-18.125rem)] sm:h-[calc(100dvh-15.875rem)] h-[calc(100dvh-15.375rem)] flex justify-center">
      <div className="flex items-center flex-col lg:flex-row justify-center lg:justify-between gap-8 max-w-[90rem] w-full mx-auto px-8 md:px-16 min-[90rem]:px-4 h-full">
        <OnlinePaymentForm />
        <div className="w-[calc(50%-2rem)] hidden lg:flex items-center justify-center">
          <Image
            src={"/payment_bg.png"}
            width={800}
            height={800}
            className="ll max-w-[31.25rem] max-h-[31.25rem]"
            alt="payment"
          />
        </div>
      </div>
    </div>
  );
}
