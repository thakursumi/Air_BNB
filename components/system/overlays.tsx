"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface ModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function Modal({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  className,
}: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent
        className={cn(
          "rounded-none border-[var(--mr-border)] bg-[var(--mr-cream)] text-[var(--mr-espresso)] shadow-[var(--shadow-elevated)]",
          className,
        )}
      >
        <DialogHeader>
          <DialogTitle className="font-serif text-[28px] font-normal leading-tight">
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="font-sans text-[length:var(--text-body-sm)] text-[var(--mr-ink-secondary)]">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

export interface DrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function Drawer({
  open,
  onOpenChange,
  trigger,
  side = "right",
  title,
  description,
  children,
  className,
}: DrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}
      <SheetContent
        side={side}
        className={cn(
          "border-[var(--mr-border)] bg-[var(--mr-ivory)] text-[var(--mr-espresso)]",
          className,
        )}
      >
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="font-serif text-[26px] font-normal leading-tight">
            {title}
          </SheetTitle>
          {description && (
            <SheetDescription className="font-sans text-[length:var(--text-body-sm)] text-[var(--mr-ink-secondary)]">
              {description}
            </SheetDescription>
          )}
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-6 pb-6">{children}</div>
      </SheetContent>
    </Sheet>
  );
}

export interface AccordionEntry {
  id: string;
  question: string;
  answer: React.ReactNode;
}

export function DesignAccordion({
  items,
  defaultValue,
  className,
}: {
  items: AccordionEntry[];
  defaultValue?: string;
  className?: string;
}) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultValue}
      className={cn("border-t border-[var(--mr-border)]", className)}
    >
      {items.map((item, idx) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className="border-b border-[var(--mr-border)]"
        >
          <AccordionTrigger className="grid min-h-[68px] grid-cols-[36px_1fr_auto] items-center gap-3 rounded-none py-4 font-serif text-[clamp(18px,2vw,22px)] font-normal leading-snug text-[var(--mr-espresso)] hover:no-underline hover:text-[var(--mr-terracotta-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mr-focus-ring)] focus-visible:ring-0">
            <span className="font-sans text-[length:var(--text-eyebrow)] tracking-[0.12em] text-[var(--mr-terracotta)]">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className="text-left">{item.question}</span>
          </AccordionTrigger>
          <AccordionContent className="pb-5 pl-[48px] pr-6 font-sans text-[length:var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--mr-ink-secondary)]">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function AccessibleTooltip({
  content,
  children,
  side = "top",
}: {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
}) {
  return (
    <TooltipProvider delayDuration={180}>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent
          side={side}
          sideOffset={6}
          className="rounded-none bg-[var(--mr-espresso)] px-3 py-2 font-sans text-[length:var(--text-caption)] text-[var(--mr-cream)] shadow-[var(--shadow-floating)]"
        >
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
