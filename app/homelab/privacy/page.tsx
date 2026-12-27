import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: siteConfig.homelabPrivacy.title,
  description: siteConfig.homelabPrivacy.description,
};

const contactHref = siteConfig.links.email;
const contactAddress = contactHref.replace(/^mailto:/, "");
const linkClassName =
  "font-medium text-primary underline-offset-4 hover:underline";

function Section({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-lg font-bold tracking-tight">
        {heading}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

export default function HomelabPrivacyPage() {
  const { title, updated } = siteConfig.homelabPrivacy;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <header>
        <h1 className="font-display text-4xl font-bold tracking-tight">
          {title}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: <time dateTime={updated}>{formatDate(updated)}</time>
        </p>
      </header>

      <Section heading="What HomeLab is">
        <p>
          HomeLab is a set of self-hosted services that {siteConfig.about.name}{" "}
          runs for himself and a small number of invited people. Today only
          Grafana (grafana.on-cloud.tw) uses Sign in with Google.
        </p>
        <p>
          HomeLab uses Sign in with Google only to check who you are. Public
          sign-up is not available. Only accounts that the owner added by hand
          can sign in.
        </p>
      </Section>

      <Section heading="Data that HomeLab receives and keeps">
        <p>
          When you sign in with Google, Google sends your name, your email
          address, your profile picture, and your Google account ID. HomeLab
          asks only for the openid, email, and profile scopes.
        </p>
        <p>
          HomeLab does not ask for access to Gmail, Google Drive, Google
          Contacts, or any other Google data.
        </p>
        <p>
          Grafana stores your name, email address, Google account ID, and the
          time of your last sign-in. It also stores the access token and the
          refresh token from Google, so that your session stays valid.
        </p>
        <p>
          The servers keep logs with your IP address and the pages that you
          request.
        </p>
      </Section>

      <Section heading="How HomeLab uses the data">
        <p>
          HomeLab uses the data to match your Google account to your HomeLab
          account, to sign you in, and to show your name in the service.
        </p>
        <p>
          Server logs are used to operate the services, find faults, and stop
          abuse.
        </p>
        <p>
          HomeLab does not sell the data and does not use it for ads or
          analytics.
        </p>
      </Section>

      <Section heading="Where the data is kept and who can see it">
        <p>
          The data is stored on servers that the owner operates in Taiwan. Only
          the owner has administrator access to these servers.
        </p>
        <p>
          Traffic to the services passes through Cloudflare, which protects the
          servers from attacks. Cloudflare sees your IP address and your
          requests. HomeLab does not share the data with anyone else, unless the
          law requires it.
        </p>
      </Section>

      <Section heading="How the data is protected">
        <p>
          All traffic uses HTTPS. Only accounts that the owner added can sign
          in. Secrets such as the Google client secret are kept outside the
          source code.
        </p>
      </Section>

      <Section heading="How long the data is kept">
        <p>
          The owner deletes your account data when your access ends, or when you
          ask for deletion. There are no backup copies, so deleted data is gone
          at once.
        </p>
        <p>Server logs are rotated by size, and old logs are deleted.</p>
      </Section>

      <Section heading="Your choices">
        <p>
          You can remove the access of HomeLab to your Google account at any
          time at{" "}
          <a
            href="https://myaccount.google.com/connections"
            target="_blank"
            rel="noreferrer"
            className={linkClassName}
          >
            myaccount.google.com/connections
          </a>
          .
        </p>
        <p>
          To see, correct, or delete your data, send an email to the address in
          the Contact section.
        </p>
      </Section>

      <Section heading="Google API Services User Data Policy">
        <p>
          HomeLab's use and transfer of information received from Google APIs
          adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noreferrer"
            className={linkClassName}
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </Section>

      <Section heading="Changes to this policy">
        <p>
          When this policy changes, the new version is published on this page
          with a new date.
        </p>
      </Section>

      <Section heading="Contact">
        <p>
          Questions and data requests:{" "}
          <a href={contactHref} className={linkClassName}>
            {contactAddress}
          </a>
        </p>
      </Section>
    </div>
  );
}
