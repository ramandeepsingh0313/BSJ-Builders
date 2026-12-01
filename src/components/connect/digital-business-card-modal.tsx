"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ContactInquiryForm } from "@/components/contact-inquiry-form";
import { DigitalBusinessCard } from "./digital-business-card";
import { ContactRound, X } from "lucide-react";

const focusable = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export function DigitalBusinessCardModal({ googleReviewUrl, googleBusinessProfileUrl }: { googleReviewUrl?: string; googleBusinessProfileUrl?: string }) {
  const pathname = usePathname(); const dialogRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => { setOpen(false); };
  useEffect(() => { if (!open) return; const previous = document.activeElement as HTMLElement | null; const previousOverflow = document.body.style.overflow; document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") { event.preventDefault(); close(); return; } if (event.key !== "Tab") return; const elements = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(focusable) ?? []); if (!elements.length) return; const first = elements[0]; const last = elements[elements.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } };
    document.addEventListener("keydown", handleKeyDown); requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>("[data-modal-close]")?.focus()); return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", handleKeyDown); previous?.focus(); };
  }, [open]);
  useGSAP(() => { if (!open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const timeline = gsap.timeline({ defaults: { ease: "power3.out" } }); timeline.fromTo(".digital-business-card-modal-backdrop", { opacity: 0 }, { opacity: 1, duration: .2 }).fromTo(".digital-business-card-modal-dialog", { opacity: 0, y: 18, scale: .98 }, { opacity: 1, y: 0, scale: 1, duration: .42 }, "<").fromTo(".digital-business-card-modal-dialog [data-card-action]", { opacity: 0, y: 9 }, { opacity: 1, y: 0, duration: .32, stagger: .035 }, "-=.14").fromTo(".digital-business-card-form", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .3 }, "<.08"); }, { dependencies: [open], scope: dialogRef, revertOnUpdate: true });
  if (pathname === "/connect" || pathname === "/services") return null;
  return <><button className="digital-business-card-trigger" type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} aria-controls="digital-business-card-dialog"><ContactRound aria-hidden="true" /><span>Connect with us</span></button>{open && <div className="digital-business-card-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) close(); }}><div ref={dialogRef} id="digital-business-card-dialog" className="digital-business-card-modal-dialog has-form" role="dialog" aria-modal="true" aria-label="BSJ Builders digital business card"><button type="button" data-modal-close className="digital-business-card-close" onClick={close} aria-label="Close digital business card"><X aria-hidden="true" /></button><DigitalBusinessCard googleReviewUrl={googleReviewUrl} googleBusinessProfileUrl={googleBusinessProfileUrl} /><section className="digital-business-card-form" aria-labelledby="digital-business-card-form-title"><p>Request a quotation</p><h2 id="digital-business-card-form-title">Tell us about the project.</h2><ContactInquiryForm /></section></div></div>}</>;
}
