"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SuccessResponse } from "@/types/ResponseTypes";
import { formatDate } from "@/lib/helper";
import { useTranslations } from "next-intl";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  paymentCardData: Partial<SuccessResponse>;
}

export default function PaymentModal({
  isOpen,
  onClose,
  paymentCardData,
}: PaymentModalProps) {
  const t = useTranslations("OnlinePaymentModal");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formSchema = z.object({
    period: z.string({
      required_error: t("validationMessages.message"),
    }),
    cardname: z.string({
      required_error: t("validationMessages.message2"),
    }),
    telnumber: z
      .string()
      .regex(/^\+993\d{8}$/, {
        message: t("validationMessages.message4"),
      })
      .min(1, { message: t("validationMessages.message3") }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      period: undefined,
      cardname: undefined,
      telnumber: undefined,
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    const JSONData = {
      ...data,
      packet: paymentCardData.packet,
      subject: paymentCardData.cardnumber,
    };
    try {
      const response = await fetch(
        `https://test.alemtv.tm/online_payment/payment`,
        {
          method: "POST",
          body: JSON.stringify(JSONData),
        }
      );
      const text = await response.text();
      const redirectUrl = text.trim();

      if (redirectUrl.startsWith("http")) {
        window.open(redirectUrl, "_blank");
        onClose();
      } else {
        console.error("Unexpected response:", redirectUrl);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">{t("title")}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2 text-base text-foreground">
              <p>
                <span className="font-medium">{t("cardnumber")}:</span>{" "}
                {paymentCardData.cardnumber || t("no")}
              </p>
              <p>
                <span className="font-medium">{t("packet")}:</span>{" "}
                {paymentCardData.packet || t("no")}
              </p>
              <p>
                <span className="font-medium">{t("price")}:</span>{" "}
                {paymentCardData.price || t("no")}
              </p>
              <p>
                <span className="font-medium">{t("end")}:</span>{" "}
                {paymentCardData.end
                  ? formatDate(paymentCardData.end, "yyyy-MM-dd HH:mm:ss")
                  : t("no")}
              </p>
            </div>

            <FormField
              name="period"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("periodLabel")}</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger size={"lg"} className="w-full">
                        <SelectValue placeholder={t("periodPlaceholder")} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1">{t("periodOptions.1")}</SelectItem>
                      <SelectItem value="3">{t("periodOptions.3")}</SelectItem>
                      <SelectItem value="6">{t("periodOptions.6")}</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="cardname"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("cardnameLabel")}</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger size={"lg"} className="w-full">
                        <SelectValue placeholder={t("cardnamePlaceholder")} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="altynasyr">
                        {t("cardnameOptions.1")}
                      </SelectItem>
                      <SelectItem value="senagat">
                        {t("cardnameOptions.2")}
                      </SelectItem>
                      <SelectItem value="rysgal">
                        {t("cardnameOptions.3")}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="telnumber"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("telnumberLabel")}</FormLabel>
                  <FormControl>
                    <Input
                      inputSize="lg"
                      placeholder={t("telnumberPlaceholder")}
                      {...field}
                      type="text"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter className="sm:justify-start">
              <Button
                type="submit"
                size="lg"
                className="w-full bg-text-primary text-white hover:bg-text-primary/90"
                disabled={isSubmitting}
                aria-label={t("sendNumber")}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("sending")}
                  </>
                ) : (
                  t("sending")
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
