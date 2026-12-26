"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { FAQS } from "@/lib/site-data";

export function HomeFaq() {
  return (
    <section className="home-faq" id="faq" aria-labelledby="faq-title">
      <div className="home-shell home-faq-grid">
        <ScrollReveal className="home-faq-aside">
          <p className="home-eyebrow">Before you arrive</p>
          <h2 id="faq-title" className="home-heading">
            Good to know
            <br />
            <em>before you book.</em>
          </h2>
          <p className="home-lead">
            Clear answers on privacy, sleeping arrangements, kitchen rules and arrival. For date-specific terms, Airbnb remains the authoritative source.
          </p>
          <Link href="/contact" className="home-text-link">
            <span>Have another question? Ask the host</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="home-faq-accordion"
          >
            {FAQS.map((item, idx) => (
              <AccordionItem
                key={item.question}
                value={`faq-${idx}`}
                className="home-faq-item"
              >
                <AccordionTrigger className="home-faq-trigger">
                  <span>{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="home-faq-content">
                  <p>{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}
