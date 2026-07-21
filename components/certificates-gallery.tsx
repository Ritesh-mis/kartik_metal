'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { CheckCircle2, Expand, ShieldCheck, X, Download } from 'lucide-react'
import { companyCertifications, certificationBadges } from '@/lib/company-assets'
import { cn } from '@/lib/utils'

type CertificatesGalleryProps = {
  showTrustBadges?: boolean
  compactBadges?: boolean
  cardClassName?: string
  imageWrapperClassName?: string
  sectionLabel?: string
}

export function CertificatesGallery({
  showTrustBadges = true,
  compactBadges = false,
  cardClassName,
  imageWrapperClassName,
  sectionLabel = 'Company certifications',
}: CertificatesGalleryProps) {
  const [activeCertificateId, setActiveCertificateId] = useState<string | null>(null)

  useEffect(() => {
    if (!activeCertificateId) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCertificateId(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [activeCertificateId])

  const activeCertificate =
    companyCertifications.find((certificate) => certificate.id === activeCertificateId) ?? null

  return (
    <>
      {showTrustBadges && (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3" aria-label="Trust badges">
          {certificationBadges.map((badge) => (
            <div
              key={badge}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm font-medium text-foreground shadow-sm backdrop-blur-sm',
                compactBadges && 'px-3 py-1.5 text-xs'
              )}
            >
              <CheckCircle2 className={cn('size-4 text-primary', compactBadges && 'size-3.5')} />
              <span>{badge}</span>
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-8 md:grid-cols-2" aria-label={sectionLabel}>
        {companyCertifications.map((certificate) => (
          <article
            key={certificate.id}
            className={cn(
              'group rounded-3xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
              cardClassName
            )}
          >
            <button
              type="button"
              className="block w-full text-left"
              aria-haspopup="dialog"
              aria-label={`View ${certificate.title} certificate`}
              onClick={() => setActiveCertificateId(certificate.id)}
            >
              <div
                className={cn(
                  'relative flex justify-center overflow-hidden rounded-2xl border border-border/80 bg-white/95 p-4',
                  imageWrapperClassName
                )}
              >
                <Image
                  src={certificate.image}
                  alt={certificate.title}
                  unoptimized
                  quality={100}
                  className="h-auto w-auto max-w-full transition-transform duration-500 group-hover:scale-[1.01]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-neutral-950/70 via-neutral-950/20 to-transparent px-4 py-4 text-white">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                    <ShieldCheck className="size-3.5" />
                    Verified Document
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                    <Expand className="size-3.5" />
                    Click to enlarge
                  </div>
                </div>
              </div>

              <div className="space-y-3 px-1 pt-5">
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl font-bold text-foreground">
                    {certificate.shortTitle}
                  </h3>
                  <p className="text-muted-foreground">{certificate.description}</p>
                </div>
                
                <a
                  href={typeof certificate.image === 'string' ? certificate.image : certificate.image.src}
                  download
                  className="inline-flex items-center gap-2 rounded-xl bg-neutral-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:bg-neutral-200"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Download className="size-3.5" />
                  Download PDF
                </a>
              </div>
            </button>
          </article>
        ))}
      </div>

      {activeCertificate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950/88 px-4 py-8 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeCertificate.title}
          onClick={() => setActiveCertificateId(null)}
        >
          <div
            className="relative max-h-full w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-card shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close certificate preview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950/80 text-white transition-colors hover:bg-neutral-950"
              onClick={() => setActiveCertificateId(null)}
            >
              <X className="size-5" />
            </button>
            <div className="max-h-[85vh] overflow-auto bg-secondary/20 p-4 md:p-6">
              <Image
                src={activeCertificate.image}
                alt={activeCertificate.title}
                unoptimized
                quality={100}
                className="mx-auto h-auto w-auto max-w-full rounded-2xl"
                sizes="100vw"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
