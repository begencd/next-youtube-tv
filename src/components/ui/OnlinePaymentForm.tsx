"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./input";
import { useState } from "react";
import { Button } from "./button";
import PaymentModal from "../modal/PaymentModal";
import { SuccessResponse } from "@/types/ResponseTypes";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";

export default function OnlinePaymentForm() {
  const t = useTranslations("OnlinePaymentPage");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activePaymentModal, setActivePaymentModal] = useState(false);
  const [successResponse, setSuccessResponse] = useState<
    Partial<SuccessResponse>
  >({});
  const formSchema = z.object({
    cardnumber: z.string().refine(
      (value) => {
        const startsWithNumber = /^\d/.test(value);

        if (startsWithNumber) {
          return value.length === 10 && /^2100\d{6}$/.test(value);
        } else {
          return /^dalem-[a-zA-Z0-9]+$/.test(value);
        }
      },
      (value) => {
        const startsWithNumber = /^\d/.test(value);
        if (startsWithNumber) {
          if (value.length !== 10) {
            return {
              message: t("validationMessages.message"),
            };
          }
          if (!/^2100\d{6}$/.test(value)) {
            return {
              message: t("validationMessages.message2"),
            };
          }
        } else {
          if (!/^dalem-[a-zA-Z0-9]+$/.test(value)) {
            return {
              message: t("validationMessages.message3"),
            };
          }
        }
        return { message: t("validationMessages.message4") };
      }
    ),
  });
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cardnumber: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      const response: any = await fetch(
        `https://test.alemtv.tm/online_payment/checkCard?cardnumber=${data.cardnumber}`,
        { method: "GET" }
      );
      const result: any = await response.json();
      if (result.message) {
        form.setError("cardnumber", {
          type: "server",
          message: t("notFoundCardNumber"),
        });
      } else {
        setSuccessResponse(result);
        setIsSubmitting(false);
        setActivePaymentModal(true);
        form.reset();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    onChange: (value: string) => void
  ) => {
    let value = e.target.value;

    const startsWithNumber = /^\d/.test(value);

    if (startsWithNumber) {
      value = value.replace(/[^0-9]/g, "");
      if (value.length > 10) {
        value = value.slice(0, 10);
      }
    } else {
      if (!value.startsWith("dalem-")) {
        value = value.replace(/[^a-zA-Z0-9]/g, "");
      }
    }

    onChange(value);
  };

  return (
    <div className="w-full lg:w-[calc(50%-2rem)] flex flex-col items-center">
      <div className="xl:mb-16 sm:mb-12 mb-8">
        <h2 className="font-bold xl:text-2xl sm:text-xl text-lg text-center lg:text-left">
          {t("title")}
        </h2>
      </div>
      <div className="w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              name="cardnumber"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      inputSize="xl"
                      placeholder={t("inputPlaceholder")}
                      {...field}
                      onChange={(e) => handleInputChange(e, field.onChange)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              size={"xl"}
              className="w-full bg-text-primary text-white hover:bg-text-primary/90  cursor-pointer"
              disabled={isSubmitting}
              aria-label={t("sendNumber")}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("sending")}
                </>
              ) : (
                <>{t("send")}</>
              )}
            </Button>
          </form>
        </Form>
      </div>
      <PaymentModal
        paymentCardData={successResponse}
        isOpen={activePaymentModal}
        onClose={() => setActivePaymentModal(false)}
      />
    </div>
  );
}
