import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { getProfile } from "@/data";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/sections/contact-form";
import { requireSection } from "@/lib/sections";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  await requireSection("contact");
  const profile = await getProfile();

  return (
    <>
      <PageHeader
        title="Get in touch"
        description="I'm open to professional conversations, collaboration, and new opportunities in quality engineering, cloud, and automation."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <ContactForm />

          <aside>
            <Card className="space-y-5">
              <h2 className="font-display text-lg font-semibold">
                Other ways to reach me
              </h2>
              <ul className="space-y-4 text-sm">
                {profile.email && (
                  <li className="flex items-center gap-3">
                    <Mail size={18} className="text-primary" aria-hidden />
                    <a
                      href={`mailto:${profile.email}`}
                      className="hover:underline"
                    >
                      {profile.email}
                    </a>
                  </li>
                )}
                {profile.location && (
                  <li className="flex items-center gap-3">
                    <MapPin size={18} className="text-primary" aria-hidden />
                    <span>{profile.location}</span>
                  </li>
                )}
                {profile.links.linkedin && (
                  <li>
                    <a
                      href={profile.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      LinkedIn profile
                    </a>
                  </li>
                )}
                {profile.links.github && (
                  <li>
                    <a
                      href={profile.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      GitHub profile
                    </a>
                  </li>
                )}
              </ul>
            </Card>
          </aside>
        </div>
      </Section>
    </>
  );
}
