import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: siteConfig.privacy.title,
  description: siteConfig.privacy.description,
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

export default function PrivacyPage() {
  const { title, updated } = siteConfig.privacy;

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

      <Section heading="What this policy covers">
        <p>
          This policy covers the websites, apps, and services that I,{" "}
          {siteConfig.about.name}, build and run as personal projects. This
          includes this website and my self-hosted HomeLab services, such as
          Grafana.
        </p>
        <p>
          When a project has its own privacy policy, that policy applies to that
          project.
        </p>
      </Section>

      <Section heading="Data that my projects collect">
        <p>
          When you sign in with Google, Google sends your name, your email
          address, your profile picture, and your Google account ID. This policy
          covers only the openid, email, and profile scopes. A project that asks
          for more Google data publishes its own privacy policy. My projects do
          not keep your profile picture.
        </p>
        <p>
          A project that you sign in to stores your name, email address, Google
          account ID, and the time of your last sign-in. It can also store the
          access token and the refresh token from Google, so that your session
          stays valid.
        </p>
        <p>
          My servers keep logs with your IP address, your browser type, and the
          pages that you request.
        </p>
        <p>
          This website collects anonymous performance data with Vercel Speed
          Insights. This data does not identify you.
        </p>
      </Section>

      <Section heading="How I use the data">
        <p>
          I use the data to sign you in, to show your name in the project, and
          to give you the features that you ask for.
        </p>
        <p>
          I use server logs and performance data to operate the projects, find
          faults, and stop abuse.
        </p>
        <p>I do not sell the data, and I do not use it for ads.</p>
      </Section>

      <Section heading="Where the data is kept and who can see it">
        <p>
          The data is stored on servers that I operate in Taiwan, or with the
          hosting providers that run a project, such as Vercel and Cloudflare.
          Only I have administrator access to my servers.
        </p>
        <p>
          These providers process the data only to run and protect the projects.
          I do not share the data with anyone else, unless the law requires it.
        </p>
      </Section>

      <Section heading="How the data is protected">
        <p>
          All traffic uses HTTPS. Projects with sign-in let only the accounts
          that I allow sign in. Secrets, such as OAuth client secrets, are kept
          outside the source code.
        </p>
      </Section>

      <Section heading="How long the data is kept">
        <p>
          I delete your account data when your access ends, or when you ask for
          deletion. Some projects keep no backup copies, so deleted data is gone
          at once.
        </p>
        <p>Server logs are rotated, and old logs are deleted.</p>
      </Section>

      <Section heading="Your choices">
        <p>
          You can remove the access of a project to your Google account at any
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
          My projects' use and transfer of information received from Google APIs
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
