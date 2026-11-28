import { ArrowUpRightIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { CertificateViewer } from "@/components/certifications/certificate-viewer";
import { certificationCategories, certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Courses and credentials"
      description="View certificate images, credential IDs, and verification details."
    >
      <div className="space-y-12">
        {certificationCategories.map((category) => {
          const items = certifications.filter((item) => item.categoryId === category.id);
          if (items.length === 0) return null;

          return (
            <div key={category.id}>
              <h3 className="text-primary mb-4 font-mono text-sm tracking-wide uppercase">
                {category.title}
              </h3>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((cert) => {
                  const hasDetails = cert.credentialId || cert.verifyUrl || cert.note;
                  return (
                    <li
                      key={cert.id}
                      className="rounded-box border-base-300 bg-base-200/40 border p-5"
                    >
                      <p className="font-semibold">{cert.title}</p>
                      <p className="text-base-content/80 mt-1 text-sm">
                        {cert.issuer} · {cert.year}
                      </p>

                      {cert.image ? (
                        <CertificateViewer id={cert.id} title={cert.title} image={cert.image} />
                      ) : null}

                      {hasDetails ? (
                        <details className="mt-3 text-sm">
                          <summary className="text-primary cursor-pointer font-medium">
                            Credential details
                          </summary>
                          <div className="text-base-content/80 mt-2 space-y-2">
                            {cert.credentialId ? (
                              <p>
                                Credential ID:{" "}
                                <span className="font-mono break-all">{cert.credentialId}</span>
                              </p>
                            ) : null}
                            {cert.note ? <p>{cert.note}</p> : null}
                            {cert.verifyUrl ? (
                              <a
                                href={cert.verifyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link inline-flex items-center gap-1"
                              >
                                Verify credential
                                <ArrowUpRightIcon className="size-4" />
                                <span className="sr-only">(opens in a new tab)</span>
                              </a>
                            ) : null}
                          </div>
                        </details>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
