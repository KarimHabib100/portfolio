interface TechPillProps {
  label: string
}

export default function TechPill({ label }: TechPillProps) {
  return (
    <span className="text-[10px] font-mono uppercase tracking-wider border border-[#C8D8E2]/20 px-2 py-0.5 rounded-full text-[#C8D8E2]/60 whitespace-nowrap">
      {label}
    </span>
  )
}
