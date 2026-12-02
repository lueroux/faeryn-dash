import wordmarkColor from '../assets/faeryn-wordmark-color.png'
import wordmarkBlack from '../assets/faeryn-wordmark-black.png'

export const BRAND_NAME = 'Faeryn'

interface BrandLogoProps {
  className?: string
  alt?: string
}

// Black wordmark on light surfaces, color wordmark on dark ones. The inactive
// variant is display:none, which also removes it from the accessibility tree,
// so the brand name is announced exactly once in either theme.
export function BrandLogo({ className = 'h-7', alt = BRAND_NAME }: BrandLogoProps) {
  return (
    <>
      <img src={wordmarkBlack} alt={alt} className={`${className} w-auto block dark:hidden`} />
      <img src={wordmarkColor} alt={alt} className={`${className} w-auto hidden dark:block`} />
    </>
  )
}
