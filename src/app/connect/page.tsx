import type { Metadata } from "next";
import { ConnectCardPage } from "@/components/connect/connect-card-page";
import { googleReviewsConfig } from "@/lib/google-reviews";
export const metadata: Metadata = { title: "Connect with BSJ Builders", description: "Connect with BSJ Builders to book a consultation or request a project quotation." };
export default function ConnectPage() { return <ConnectCardPage {...googleReviewsConfig} />; }
