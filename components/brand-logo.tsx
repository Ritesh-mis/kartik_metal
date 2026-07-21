import Image from 'next/image'
import Link from 'next/link'
import { companyLogo } from '@/lib/company-assets'
import { cn } from '@/lib/utils'

type BrandLogoProps = {
  href?: string
  className?: string
  imageClassName?: string
  priority?: boolean
  withFrame?: boolean
}

export function BrandLogo({
  href = '/',
  className,
  imageClassName,
  priority = false,
  withFrame = false,
}: BrandLogoProps) {
  const image = (
    <div
      className={cn(
        'relative flex items-center',
        withFrame && 'rounded-xl bg-white px-3 py-2 shadow-sm ring-1 ring-black/5',
        className
      )}
    >
      <Image
        src={companyLogo}
        alt="Kartik Metal Alloys"
        priority={priority}
        className={cn('h-full w-auto object-contain', imageClassName)}
        sizes="(max-width: 768px) 220px, 480px"
      />
    </div>
  )

  return (
    <Link href={href} aria-label="Kartik Metal Alloys" className="block">
      {image}
    </Link>
  )
}
