interface LiveProjectButtonProps {
  label: string
  href: string
  target?: string
}

export default function LiveProjectButton({ label, href, target }: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      className="inline-block rounded-full border-2 border-[#C8D8E2]/40 text-[#C8D8E2] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm hover:bg-[#C8D8E2]/[0.08] transition-all duration-200"
    >
      {label}
    </a>
  )
}
