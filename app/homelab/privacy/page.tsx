import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.homelabPrivacy.title,
  description: siteConfig.homelabPrivacy.description,
};

const contactHref = siteConfig.links.email;
const contactAddress = contactHref.replace(/^mailto:/, "");

const sections = [
  {
    heading: "What HomeLab is",
    body: [
      `HomeLab is a set of self-hosted services that ${siteConfig.about.name} runs for himself and a small number of invited people, for example Grafana at grafana.on-cloud.tw.`,
      "HomeLab uses Sign in with Google only to check who you are. Public sign-up is not available. Only accounts that were added by hand can sign in.",
    ],
  },
  {
    heading: "Data that HomeLab receives",
    body: [
      "When you sign in with Google, Google sends your name, your email address, and your Google account ID. HomeLab asks only for the openid, email, and profile scopes.",
      "HomeLab does not ask for access to Gmail, Google Drive, Google Contacts, or any other Google data.",
      "The services also record the time of your last sign-in, and keep server logs with your IP address and the pages that you request.",
    ],
  },
  {
    heading: "How HomeLab uses the data",
    body: [
      "HomeLab uses the data to match your Google account to your HomeLab account, to sign you in, and to show your name in the service.",
      "Server logs are used to operate the services, find faults, and stop abuse.",
      "HomeLab does not sell the data, does not share it with others, and does not use it for ads or analytics.",
    ],
  },
  {
    heading: "Where the data is kept",
    body: [
      "The data is stored on servers that the owner operates in Taiwan. Traffic to the services passes through Cloudflare, which protects the servers from attacks.",
      "Data is given to a third party only when the law requires it.",
    ],
  },
  {
    heading: "How long the data is kept",
    body: [
      "Your account data is kept while you have access to HomeLab. It is deleted when your access is removed, or when you ask for deletion.",
      "Server logs rotate and are deleted automatically.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You can remove the access of HomeLab to your Google account at any time at myaccount.google.com/connections.",
      `To see, correct, or delete your data, send an email to ${contactAddress}.`,
    ],
  },
  {
    heading: "Google API Services User Data Policy",
    body: [
      "The use of information that HomeLab receives from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "When this policy changes, the new version is published on this page with a new date.",
    ],
  },
];

export default function HomelabPrivacyPage() {
  const { title, updated } = siteConfig.homelabPrivacy;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <header>
        <h1 className="font-display text-4xl font-bold tracking-tight">
          {title}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: {updated}
        </p>
      </header>

      {sections.map((section) => (
        <section className="mt-10" key={section.heading}>
          <h2 className="font-display text-lg font-bold tracking-tight">
            {section.heading}
          </h2>
          <div className="mt-3 space-y-3">
            {section.body.map((line) => (
              <p className="leading-relaxed text-muted-foreground" key={line}>
                {line}
              </p>
            ))}
          </div>
        </section>
      ))}

      <section className="mt-10">
        <h2 className="font-display text-lg font-bold tracking-tight">
          Contact
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Questions about this policy:{" "}
          <a
            href={contactHref}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {contactAddress}
          </a>
        </p>
      </section>
    </div>
  );
}
