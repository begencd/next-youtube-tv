"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TvChannelType } from "@/types/ResponseTypes";
import TvChannels from "../sections/TvChannels";

interface TvChannelsModalProps {
  isOpen: boolean;
  onClose: () => void;
  channels: TvChannelType[];
  headline?: string;
}

export default function TvChannelsModal({
  isOpen,
  onClose,
  channels,
  headline = "Teleýaýlymlarymyz",
}: TvChannelsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="!max-w-[calc(100%-2.5rem)] xl:!max-w-[calc(100%-12.5rem)] max-h-[90dvh]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">{headline}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-6 max-h-[80dvh] overflow-auto pr-4">
          <div className="grid  grid-cols-4 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-12 gap-2 w-full mx-auto">
            <TvChannels channels={channels} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
