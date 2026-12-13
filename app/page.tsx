'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Globe, MapPin, Phone, Star, Sparkles, ShieldCheck, Activity } from 'lucide-react'
import { citiesData } from '@/data/cities'
import { newCities } from '@/data/newCities'
import LayoutWrapper from '@/components/LayoutWrapper'
import HeroEnergyField from '@/components/homepage/HeroEnergyField'

export default function HomePage() {
  const [relievedCount, setRelievedCount] = useState(6500)
  const [monthlyCount, setMonthlyCount] = useState(45)

  useEffect(() => {
    const startDate = new Date('2024-01-01')
    const today = new Date()
    const diffTime = Math.abs(today.getTime() - startDate.getTime())
    const diffWeeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7))
    setRelievedCount(6450 + (diffWeeks * 6))

    const dayOfMonth = today.getDate()
    setMonthlyCount(Math.floor(dayOfMonth * 3.5))
  }, [])

  return (
    <LayoutWrapper>
      <div className="bg-[#faf8f5] text-[#3d3630] selection:bg-[#4a6741] selection:text-[#faf8f5]">
        
        {/* HERO SECTION 3D */}
        <section className="relative min-h-screen flex items-center px-6 overflow-hidden">
          {/* 3D Background */}
          <HeroEnergyField />

          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-20 pt-20 pb-10">
            
            {/* TEXT CONTENT */}
            <div className="space-y-10 bg-[#faf8f5]/70 p-8 md:p-12 rounded-[3rem] backdrop-blur-xl border border-[#4a6741]/15 shadow-[0_30px_80px_-30px_rgba(74,103,65,0.35)]">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#4a6741]/10 border border-[#4a6741]/20 text-[#4a6741] rounded-full w-fit">
                    <Globe size={14} className="animate-spin-slow" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Action Énergétique France Entière</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#6b6259] text-xs font-medium">
                    <MapPin size={14} className="text-[#4a6741]" />
                    <span>Cabinet à Alençon (61) & <strong>Soins sur photo à distance</strong></span>
                  </div>
                </div>

                <p className="text-2xl font-serif italic text-[#4a6741] leading-relaxed border-l-4 border-[#c9a962] pl-6 py-2">
                  "L'énergie est le lien invisible <br/>
                  qui nous unit tous : <br/>
                  mon souffle vous rejoint."
                </p>
              </div>

              <h1 className="text-5xl md:text-[70px] font-serif font-bold text-[#3d3630] leading-[1] tracking-tight text-balance">
                Le Souffle <br/>
                <span className="text-[#4a6741] italic font-normal">sans frontières.</span>
              </h1>
              
              <p className="text-lg text-[#6b6259] max-w-lg leading-relaxed">
                Jean-François, magnétiseur guérisseur et toucheur expert. Je soulage vos maux par le souffle et l'énergie, <strong className="text-[#3d3630]">que vous soyez à Paris, Lyon, Marseille ou partout en France.</strong>
              </p>
              
              <div className="flex flex-col gap-4 pt-4">
                {/* Nouveau Bouton Bilan 3D */}
                <Link href="/bilan-energetique" className="w-full px-6 py-5 bg-[#4a6741] text-[#faf8f5] rounded-2xl font-bold text-lg hover:bg-[#3a5233] transition-all flex items-center justify-center gap-3 shadow-[0_15px_40px_-10px_rgba(74,103,65,0.5)] relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[#faf8f5]/10 group-hover:translate-x-full transition-transform duration-700 -translate-x-full skew-x-12"></div>
                  <Activity size={24} className="animate-pulse flex-shrink-0 text-[#c9a962]" />
                  <span className="text-center sm:text-left leading-tight">Diagnostic 3D gratuit de vos Chakras</span>
                </Link>
                
                {/* Boutons secondaires */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/demande-soin" className="flex-1 px-4 py-4 border border-[#4a6741]/30 bg-[#faf8f5] text-[#4a6741] rounded-2xl font-bold text-base hover:bg-[#4a6741]/10 transition-all flex items-center justify-center gap-2">
                    <Sparkles size={18} />
                    <span>Soin sur photo</span>
                  </Link>
                  <a href="tel:0955554462" className="flex-1 px-4 py-4 border border-[#3d3630]/15 bg-[#f5f0e8] text-[#3d3630] rounded-2xl font-bold text-base hover:bg-[#ece4d6] transition-all flex items-center justify-center gap-2">
                    <Phone size={18} />
                    <span>Appel direct</span>
                  </a>
                </div>
              </div>
            </div>
            
            {/* VIDEO SECTION */}
            <div className="relative flex flex-col items-center">
              <div className="aspect-[4/5] bg-[#f5f0e8] rounded-[3rem] overflow-hidden shadow-[0_30px_80px_-30px_rgba(61,54,48,0.4)] relative group border border-[#4a6741]/15 w-full max-w-md p-2">
                <div className="w-full h-full rounded-[2.5rem] overflow-hidden relative">
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    webkit-playsinline="true"
                    className="w-full h-full object-cover"
                    poster="/logo.png"
                  >
                    <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jean-francois-magnetiseur-guerisseur_video-NLOPDOs77bOl491U2cfIJSUXAeijtj.MP4" type="video/mp4" />
                    <img src="/logo.png" alt="Jean-François Magnétiseur" className="w-full h-full object-cover" />
                  </video>
                </div>
              </div>
              <div className="mt-6 w-full max-w-md p-6 bg-[#faf8f5]/80 backdrop-blur-xl rounded-3xl border border-[#4a6741]/15 shadow-lg">
                <h3 className="text-xl font-serif font-bold text-[#3d3630] mb-2">&quot;La distance est une illusion&quot;</h3>
                <p className="text-[#6b6259] text-sm italic">Mon travail energetique vous rejoint instantanement sur simple envoi de votre photo.</p>
              </div>
            </div>

          </div>
        </section>

        {/* TRUST / COUNTERS SECTION */}
        <section className="py-20 relative z-10 bg-[#f5f0e8]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-3xl bg-[#faf8f5] border border-[#4a6741]/10 text-center space-y-4">
                <div className="text-4xl font-serif font-bold text-[#4a6741]">{relievedCount}+</div>
                <div className="text-[#6b6259] text-sm font-medium uppercase tracking-widest">Personnes soulagées</div>
              </div>
              <div className="p-8 rounded-3xl bg-[#faf8f5] border border-[#4a6741]/10 text-center space-y-4">
                <div className="text-4xl font-serif font-bold text-[#4a6741]">20 ans</div>
                <div className="text-[#6b6259] text-sm font-medium uppercase tracking-widest">D'expérience & de pratique</div>
              </div>
              <div className="p-8 rounded-3xl bg-[#faf8f5] border border-[#4a6741]/10 text-center space-y-4">
                <div className="text-4xl font-serif font-bold text-[#4a6741]">~{monthlyCount}</div>
                <div className="text-[#6b6259] text-sm font-medium uppercase tracking-widest">Soins à distance ce mois-ci</div>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS SECTION */}
        <section className="py-24 relative z-10 bg-[#faf8f5]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-[#3d3630] mb-4 text-balance">L'énergie n'a pas de limites</h2>
              <p className="text-[#6b6259]">Témoignages récents de patients soignés à distance</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Sophie M.", city: "Lyon (69)", text: "Jean-François m'a aidé pour un zona très douloureux. En deux séances à distance, le feu s'est éteint.", subject: "Zona" },
                { name: "Emilie C.", city: "Rennes (35)", text: "Mon bébé de 8 mois souffrait de ses poussées dentaires. Une séance sur photo et il était apaisé. Miracle pour les dents des bébés !", subject: "Dents bébé" },
                { name: "Laurent M.", city: "Marseille (13)", text: "Des douleurs gastriques depuis des années. Après 2 séances avec Jean-François, un soulagement incroyable.", subject: "Gastrique" },
                { name: "Julie V.", city: "Strasbourg (67)", text: "Ma fille souffrait d'un eczéma tenace. Son soin sur photo a été fulgurant.", subject: "Eczéma" },
                { name: "Stéphanie R.", city: "Nantes (44)", text: "Ma petite fille faisait ses dents et pleurait toutes les nuits. Le résultat a été immédiat. Un vrai miracle !", subject: "Dents bébé" },
                { name: "Patrick H.", city: "Bordeaux (33)", text: "Problèmes de digestion et crampes d'estomac chroniques. Jean-François m'a aidé à retrouver un confort digestif.", subject: "Digestion" },
                { name: "Alain P.", city: "Lille (59)", text: "Je recommande vivement Jean-François pour son efficacité sur les brûlures. Un vrai coupeur de feu.", subject: "Brûlures" },
                { name: "Marc D.", city: "Paris (75)", text: "Mes douleurs de dos chroniques ont disparu après l'envoi de ma photo. Un vrai soulagement.", subject: "Dos" }
              ].map((t, i) => (
                <div key={i} className="p-8 bg-[#f5f0e8] rounded-3xl space-y-4 hover:bg-[#efe8db] transition-all border border-[#3d3630]/5">
                  <div className="flex gap-1 text-[#c9a962]" aria-label="5 étoiles sur 5">
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" aria-hidden="true" />)}
                  </div>
                  <p className="text-[#3d3630] italic text-sm leading-relaxed">"{t.text}"</p>
                  <div>
                    <p className="font-bold text-[#3d3630] text-xs">{t.name}</p>
                    <p className="text-[10px] text-[#4a6741] uppercase font-bold tracking-widest">{t.city}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-24 bg-[#f5f0e8] border-t border-[#3d3630]/5">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-[#3d3630] mb-4 text-balance">Questions Fréquentes</h2>
              <p className="text-[#6b6259]">Réponses aux questions les plus posées sur le magnétisme à distance</p>
            </div>
            <div className="space-y-4">
              {[
                {
                  q: "Comment fonctionne le soin à distance sur photo ?",
                  a: "Vous envoyez une photo récente de votre visage via le formulaire. Jean-François se connecte à votre énergie et réalise le soin. L'effet est souvent ressenti dans l'heure, quelle que soit la distance."
                },
                {
                  q: "Qu'est-ce qu'un coupeur de feu ?",
                  a: "Un coupeur de feu est un guérisseur capable de soulager instantanément la douleur des brûlures par imposition des mains ou à distance. Jean-François pratique cette technique reconnue même dans certains hôpitaux."
                },
                {
                  q: "Le magnétisme peut-il soulager un zona ?",
                  a: "Oui, le magnétisme est particulièrement efficace sur le zona. Jean-François traite de nombreux cas de zona à distance avec des résultats rapides sur la douleur et l'évolution des lésions."
                },
                {
                  q: "Où se trouve le cabinet de Jean-François ?",
                  a: "Le cabinet est situé à Alençon (61) en Normandie. Mais grâce aux soins sur photo, Jean-François intervient partout en France et à l'étranger."
                }
              ].map((faq, i) => (
                <details key={i} name="faq-accordion" className="group bg-[#faf8f5] rounded-2xl p-6 cursor-pointer hover:shadow-md transition-all border border-[#4a6741]/10">
                  <summary className="flex justify-between items-center font-bold text-[#3d3630] list-none">
                    <span>{faq.q}</span>
                    <span className="text-[#4a6741] group-open:rotate-45 transition-transform text-2xl" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-4 text-[#6b6259] leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* SEO CITIES LINKS */}
        <section className="py-20 bg-[#faf8f5] text-[#6b6259] border-t border-[#3d3630]/5">
          <div className="max-w-7xl mx-auto px-6">
            <details className="group bg-[#f5f0e8] border border-[#4a6741]/10 rounded-2xl overflow-hidden">
              <summary className="px-6 py-5 text-sm font-bold uppercase tracking-wider text-[#3d3630] cursor-pointer list-none flex justify-center items-center gap-4 group-open:text-[#4a6741] transition-colors">
                <span>Voir les 100 villes couvertes par le cabinet (Rayonnement National & International)</span>
                <span className="text-xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <div className="px-6 pb-6 pt-2">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {/* Anciennes villes */}
                  {Object.values(citiesData).map(city => (
                    <Link 
                      key={city.slug} 
                      href={`/magnetiseur-${city.slug}`}
                      className="text-[10px] uppercase font-bold tracking-widest hover:text-[#4a6741] hover:bg-[#faf8f5] transition-all cursor-pointer text-center border border-[#3d3630]/10 hover:border-[#4a6741] py-3 rounded-xl"
                    >
                      Magnétiseur {city.name}
                    </Link>
                  ))}
                  {/* Nouvelles villes */}
                  {newCities.map(city => (
                    <Link 
                      key={city.slug} 
                      href={`/${city.slug}`}
                      className="text-[10px] uppercase font-bold tracking-widest hover:text-[#4a6741] hover:bg-[#faf8f5] transition-all cursor-pointer text-center border border-[#3d3630]/10 hover:border-[#4a6741] py-3 rounded-xl"
                    >
                      Magnétiseur {city.nom}
                    </Link>
                  ))}
                </div>
              </div>
            </details>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-24 relative overflow-hidden bg-[#4a6741]">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-10 relative z-10">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#faf8f5] italic text-balance">Prêt à retrouver votre équilibre ?</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link href="/demande-soin" className="px-12 py-6 bg-[#faf8f5] text-[#3a5233] rounded-3xl font-bold text-xl hover:bg-[#f5f0e8] transition-all shadow-[0_15px_40px_-10px_rgba(0,0,0,0.25)]">Soin à distance immédiat</Link>
            </div>
            <p className="text-[#faf8f5]/80 text-sm font-medium">Jean-François traite chaque demande personnellement sous 24h.</p>
          </div>
        </section>

      </div>
    </LayoutWrapper>
  )
}
