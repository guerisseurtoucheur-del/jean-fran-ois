'use client'

import Link from 'next/link'

interface CgvConsentProps {
  checked: boolean
  onChange: (checked: boolean) => void
  id?: string
}

export default function CgvConsent({ checked, onChange, id = 'cgv-consent' }: CgvConsentProps) {
  return (
    <div className="mb-5 flex flex-col gap-3">
      <p className="rounded-2xl border border-[#c9a962]/50 bg-[#c9a962]/10 p-4 text-sm leading-relaxed text-[#3d3630]">
        <strong className="font-semibold">Important : </strong>
        le magnétisme est une pratique complémentaire qui ne remplace en aucun cas un avis, un diagnostic ou un traitement médical. Consultez toujours votre médecin et ne stoppez jamais un traitement en cours.
      </p>
    <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#4a6741]"
          required
        />
        <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed text-[#3d3630]">
          {"J'ai lu et j'accepte les "}
          <Link
            href="/cgv"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#4a6741] underline underline-offset-2 hover:text-[#3a5233]"
          >
            conditions générales de vente
          </Link>
          {
            ". Je demande que le soin commence avant la fin du délai de rétractation de 14 jours et je reconnais perdre mon droit de rétractation une fois le soin entièrement réalisé."
          }
        </label>
      </div>
    </div>
    </div>
  )
}
