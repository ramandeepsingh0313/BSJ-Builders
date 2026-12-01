"use client";
import { ContactInquiryForm } from "@/components/contact-inquiry-form";
import { DigitalBusinessCard } from "./digital-business-card";
export function ConnectCardPage({ googleReviewUrl, googleBusinessProfileUrl }: { googleReviewUrl?: string; googleBusinessProfileUrl?: string }) { return <section className="digital-connect-page"><div className="digital-connect-page-inner has-form"><DigitalBusinessCard googleReviewUrl={googleReviewUrl} googleBusinessProfileUrl={googleBusinessProfileUrl} /><section className="digital-business-card-form digital-connect-form" aria-labelledby="connect-form-title"><p>Request a quotation</p><h2 id="connect-form-title">Tell us about the project.</h2><ContactInquiryForm /></section></div></section>; }
