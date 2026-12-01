"use client";

import { Building2, ExternalLink, Globe2, Mail, Phone, Save, Send } from "lucide-react";
import Image from "next/image";
import { contactInfo, whatsappMessage } from "@/lib/contact-info";

type DigitalBusinessCardProps = { className?: string; googleReviewUrl?: string; googleBusinessProfileUrl?: string };

function FacebookMark() { return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.7 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.2H8v3.1h2.9v8h2.8Z" /></svg>; }
function InstagramMark() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>; }

function saveContact() {
  const card = ["BEGIN:VCARD", "VERSION:3.0", "FN:BSJ Builders", "ORG:BSJ Builders", "TITLE:Building Trust. Creating Spaces.", `TEL;TYPE=WORK,VOICE:+${contactInfo.phoneE164}`, `EMAIL;TYPE=WORK:${contactInfo.email}`, `ADR;TYPE=WORK:;;${contactInfo.address.replace(/,/g, ";")};;;;`, "END:VCARD"].join("\r\n");
  const url = URL.createObjectURL(new Blob([card], { type: "text/vcard;charset=utf-8" }));
  const link = document.createElement("a"); link.href = url; link.download = "bsj-builders.vcf"; link.click(); URL.revokeObjectURL(url);
}

export function DigitalBusinessCard({ className = "", googleReviewUrl, googleBusinessProfileUrl }: DigitalBusinessCardProps) {
  const whatsappUrl = `https://wa.me/${contactInfo.phoneE164}?text=${encodeURIComponent(whatsappMessage)}`;
  return <article className={`digital-business-card ${className}`} aria-label="BSJ Builders digital business card">
    <div className="digital-business-card-visual"><Image src="/images/home/hero.jpg" alt="BSJ Builders construction project" fill sizes="(min-width: 781px) 470px, 100vw" /><div className="digital-business-card-visual-grid" aria-hidden="true" /><header className="digital-business-card-header"><span className="digital-business-card-mark" aria-hidden="true"><Building2 /></span><div><p>BSJ Builders</p><span>Sangrur, Punjab</span></div><span className="digital-business-card-status">Connect / 01</span></header><div className="digital-business-card-intro"><p className="digital-business-card-kicker">Construction / Renovation / Civil</p><h1>Building Trust.<br /><em>Creating Spaces.</em></h1><p>Start a project conversation with our construction team.</p></div>{googleBusinessProfileUrl && <a className="digital-google-reviews-badge" href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer" aria-label="Read BSJ Builders Google reviews (opens in a new tab)" data-card-action><span aria-hidden="true">G</span><b>Google Reviews</b><small>Read our reviews</small><ExternalLink aria-hidden="true" /></a>}</div>
    <div className="digital-business-card-content"><div className="digital-business-card-content-top"><span>BSJ / Punjab</span><span>Available for projects</span></div><div className="digital-business-card-links" aria-label="Contact actions"><a href="/" data-card-action><Globe2 aria-hidden="true" /><span>Visit website</span><ExternalLink aria-hidden="true" /></a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-card-action><Send aria-hidden="true" /><span>WhatsApp</span><ExternalLink aria-hidden="true" /></a><a href={`tel:+${contactInfo.phoneE164}`} data-card-action><Phone aria-hidden="true" /><span>{contactInfo.phoneDisplay}</span><ExternalLink aria-hidden="true" /></a><a href={`mailto:${contactInfo.email}`} data-card-action><Mail aria-hidden="true" /><span>Email BSJ Builders</span><ExternalLink aria-hidden="true" /></a>{googleReviewUrl && <a href={googleReviewUrl} target="_blank" rel="noopener noreferrer" aria-label="Write a Google review for BSJ Builders (opens in a new tab)" data-card-action><span className="digital-google-review-link-mark" aria-hidden="true">G</span><span>Write a review</span><ExternalLink aria-hidden="true" /></a>}<a href="https://www.instagram.com/bsjbuilders" target="_blank" rel="noopener noreferrer" data-card-action><InstagramMark /><span>Instagram</span><ExternalLink aria-hidden="true" /></a><a href="https://www.facebook.com/bsjbuilders" target="_blank" rel="noopener noreferrer" data-card-action><FacebookMark /><span>Facebook</span><ExternalLink aria-hidden="true" /></a></div><button className="digital-business-card-save" type="button" onClick={saveContact} data-card-action><Save aria-hidden="true" />Save contact</button></div>
  </article>;
}
