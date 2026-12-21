import SectionTitle from "../SectionTitle";
import PrivacySection from "./PrivacySection";
import { APP_NAME, CONTACT_EMAIL, LAST_UPDATED } from "../../constants/app";
import { PRIVACY_SECTIONS } from "../../constants/privacy";

export default function PrivacyPolicy() {
  return (
    <section id="privacy" className="mx-auto max-w-3xl px-4 py-12">
      <SectionTitle
        title="Privacy Policy"
        subtitle={`This policy explains how ${APP_NAME} handles user information.`}
      />
      <p className="mt-3 text-sm text-muted">
        Last updated: {LAST_UPDATED}
      </p>

      <div className="mt-8 space-y-6">
        {PRIVACY_SECTIONS.map(({ heading, body }) => (
          <PrivacySection key={heading} heading={heading}>
            <p className="text-[15px] leading-7 text-ink/75">{body}</p>
          </PrivacySection>
        ))}

        <PrivacySection heading="Contact Information">
          <p className="text-[15px] leading-7 text-ink/75">
            If you have questions or concerns about this Privacy Policy, you may
            contact the developer at:
          </p>
          <div className="my-3 h-px bg-brand-100" />
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[15px] font-bold text-brand hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </PrivacySection>
      </div>
    </section>
  );
}
