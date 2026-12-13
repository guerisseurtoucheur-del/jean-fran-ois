import LayoutWrapper from '@/components/LayoutWrapper'
import Link from 'next/link'
import { Droplets, Phone, Star, ArrowRight, Camera, MessageCircle, HeartHandshake, Info } from 'lucide-react'

const faqs = [
  {
    q: "Le magnetisme peut-il aider en cas d'eczema ?",
    a: "Beaucoup de personnes consultent un magnetiseur pour apaiser les demangeaisons, les sensations de brulure et la nervosite qui accompagnent l'eczema. Le magnetisme agit en complement : il ne remplace ni le diagnostic ni le traitement de votre medecin ou de votre dermatologue.",
  },
  {
    q: 'Comment se passe un soin a distance sur photo pour l eczema ?',
    a: "Vous envoyez une photo recente de vous (visage bien visible, seul sur la photo), votre prenom, votre date de naissance et la zone concernee. Jean-Francois travaille ensuite sur votre photo, au calme, puis vous recontacte pour faire le point. Vous n'avez rien a faire pendant le soin, si ce n'est rester disponible si possible.",
  },
  {
    q: 'Combien de seances faut-il ?',
    a: "Cela depend de l'anciennete de l'eczema et de chaque personne. Certaines personnes ressentent un apaisement des la premiere seance, d'autres ont besoin de deux ou trois soins espaces de quelques jours. Jean-Francois vous dit honnetement apres le premier soin s'il est utile de continuer.",
  },
  {
    q: 'Le soin convient-il aux bebes et aux enfants ?',
    a: "Oui. L'eczema du nourrisson et de l'enfant fait partie des demandes les plus frequentes. Pour un enfant, c'est un parent qui fait la demande et envoie la photo. Le soin a distance est particulierement adapte : l'enfant n'a pas besoin de se deplacer ni de rester immobile.",
  },
  {
    q: "Faut-il arreter son traitement ?",
    a: "Non, jamais. Continuez les soins prescrits par votre medecin ou votre dermatologue. Le magnetisme vient en complement, et Jean-Francois ne vous demandera jamais d'interrompre un traitement.",
  },
  {
    q: 'Combien coute un soin ?',
    a: "Le soin a distance a un tarif fixe, indique au moment de la demande, avec paiement securise par PayPal ou carte bancaire. Les consultations au cabinet d'Alencon et a domicile fonctionnent au don libre.",
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const formes = [
  {
    title: 'Eczema atopique',
    desc: "La forme la plus frequente, souvent presente des l'enfance et liee a un terrain familial. Elle evolue par poussees, avec des plaques seches et des demangeaisons qui reveillent la nuit.",
  },
  {
    title: 'Eczema de contact',
    desc: "Une reaction de la peau a une substance (bijoux, produits menagers, cosmetiques, gants). Les plaques apparaissent la ou la peau a ete en contact avec le produit.",
  },
  {
    title: 'Eczema des mains',
    desc: "Tres courant chez les personnes qui se lavent souvent les mains ou manipulent des produits irritants. Crevasses et fissures peuvent rendre les gestes du quotidien douloureux.",
  },
  {
    title: 'Psoriasis',
    desc: "Different de l'eczema, il forme des plaques epaisses, rouges et recouvertes de squames, souvent aux coudes, aux genoux ou au cuir chevelu. Le stress est un facteur de poussee bien connu.",
  },
]

const etapes = [
  {
    icon: Camera,
    title: 'Vous envoyez votre demande',
    desc: "Via le formulaire, avec une photo recente, votre prenom, votre date de naissance et la ou les zones touchees. Pour un enfant, c'est le parent qui fait la demande.",
  },
  {
    icon: HeartHandshake,
    title: 'Jean-Francois realise le soin',
    desc: "Il travaille sur votre photo, au calme, en se concentrant sur les zones indiquees. Vous pouvez rester chez vous et vaquer a vos occupations.",
  },
  {
    icon: MessageCircle,
    title: 'Vous faites le point ensemble',
    desc: "Apres le soin, Jean-Francois prend de vos nouvelles. Si un deuxieme soin est utile, il vous le dit simplement, sans engagement.",
  },
]

const conseils = [
  "Hydratez la peau chaque jour avec une creme emolliente, de preference juste apres la douche.",
  "Preferez des douches courtes et tiedes, et sechez la peau en tamponnant sans frotter.",
  "Portez du coton plutot que de la laine ou des matieres synthetiques en contact avec la peau.",
  "Gardez les ongles courts, surtout chez les enfants, pour limiter les lesions dues au grattage.",
  "Notez ce qui precede les poussees (stress, aliment, produit, saison) pour mieux les anticiper.",
]

const temoignages = [
  {
    name: 'Sophie, 38 ans',
    city: 'Rennes',
    text: "Mon eczema aux mains me faisait souffrir depuis des annees. Apres trois seances avec Jean-Francois, les demangeaisons se sont nettement calmees et ma peau a enfin pu se reparer.",
  },
  {
    name: 'La maman de Thomas, 8 ans',
    city: 'Nice',
    text: "Mon fils se grattait jusqu'au sang et dormait tres mal. Depuis le soin, il est beaucoup plus apaise et passe enfin de bonnes nuits. On continue bien sur le suivi avec le dermatologue.",
  },
  {
    name: 'Isabelle, 52 ans',
    city: 'Strasbourg',
    text: "Psoriasis depuis vingt ans, j'avais tout essaye. Les soins de Jean-Francois m'ont apporte un vrai apaisement, surtout pendant les periodes de stress ou les plaques revenaient.",
  },
]

const liensUtiles = [
  { href: '/magnetiseur-zona', label: 'Magnetiseur pour le zona' },
  { href: '/coupeur-de-feu', label: 'Coupeur de feu : brulures et radiotherapie' },
  { href: '/magnetiseur-stress-anxiete', label: 'Magnetiseur pour le stress et l anxiete' },
  { href: '/magnetiseur-a-distance', label: 'Comment fonctionne le soin a distance' },
]

export default function MagnetiseurEczemaPage() {
  return (
    <LayoutWrapper>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="min-h-screen bg-[#faf8f5] text-[#3d3630]">
        <section className="py-20 md:py-28 bg-[#f5f0e8]">
          <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#4a6741]/30 bg-[#faf8f5] text-[#4a6741] text-xs font-bold uppercase tracking-widest">
              <Droplets size={14} aria-hidden="true" />
              Eczema, psoriasis, peau irritee
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-balance leading-tight">
              Magnetiseur pour l&apos;eczema : apaiser la peau et les demangeaisons
            </h1>
            <p className="text-lg md:text-xl text-[#6b6259] leading-relaxed text-pretty max-w-2xl">
              Jean-Francois, magnetiseur depuis plus de 20 ans, accompagne les personnes souffrant d&apos;eczema et de
              psoriasis, adultes comme enfants. Soins a distance sur photo partout en France, ou au cabinet
              d&apos;Alencon.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/demande-soin"
                className="px-8 py-4 rounded-2xl bg-[#4a6741] text-[#faf8f5] font-bold flex items-center justify-center gap-2 hover:bg-[#3a5233] transition-colors"
              >
                Demander un soin pour mon eczema
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href="tel:0955554462"
                className="px-8 py-4 rounded-2xl border border-[#3d3630]/20 font-bold flex items-center justify-center gap-2 hover:bg-[#faf8f5] transition-colors"
              >
                <Phone size={18} aria-hidden="true" />
                09 55 55 44 62
              </a>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-3xl mx-auto px-6 flex flex-col gap-6">
            <h2 className="text-3xl font-serif font-bold text-balance">Vivre avec l&apos;eczema</h2>
            <p className="leading-relaxed text-[#6b6259]">
              L&apos;eczema, ou dermatite atopique, est une inflammation de la peau qui se manifeste par des
              demangeaisons, des rougeurs, une peau tres seche et parfois des suintements. Il evolue souvent par
              poussees, avec des periodes calmes puis des crises, sans qu&apos;on sache toujours pourquoi.
            </p>
            <p className="leading-relaxed text-[#6b6259]">
              Au-dela de la peau, c&apos;est tout le quotidien qui est touche : les nuits hachees par le grattage, la
              gene de montrer ses mains ou ses bras, la fatigue, et chez les enfants, l&apos;agitation et les
              pleurs. Le stress aggrave souvent les poussees, et les poussees augmentent le stress : un cercle
              difficile a briser.
            </p>
            <p className="leading-relaxed text-[#6b6259]">
              C&apos;est souvent a ce moment-la que l&apos;on pense au magnetiseur. Le soin vise a apaiser : calmer
              les sensations de brulure et de demangeaison, et aider la personne a retrouver de la detente. Il
              s&apos;ajoute au suivi medical, il ne le remplace pas.
            </p>
          </div>
        </section>

        <section className="py-20 bg-[#f5f0e8]">
          <div className="max-w-6xl mx-auto px-6 flex flex-col gap-12">
            <h2 className="text-3xl font-serif font-bold text-center text-balance">
              Les formes d&apos;eczema pour lesquelles on me consulte
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {formes.map((f) => (
                <article key={f.title} className="p-8 rounded-3xl bg-[#faf8f5] border border-[#3d3630]/10 flex flex-col gap-3">
                  <h3 className="text-xl font-serif font-bold text-[#4a6741]">{f.title}</h3>
                  <p className="leading-relaxed text-[#6b6259]">{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6 flex flex-col gap-12">
            <div className="flex flex-col gap-4 text-center items-center">
              <h2 className="text-3xl font-serif font-bold text-balance">Comment se deroule un soin a distance</h2>
              <p className="text-[#6b6259] leading-relaxed max-w-2xl">
                Le soin sur photo est la formule la plus demandee : pas de deplacement, et il convient aussi bien
                aux adultes qu&apos;aux bebes et aux enfants.
              </p>
            </div>
            <ol className="grid md:grid-cols-3 gap-6">
              {etapes.map((e, i) => (
                <li key={e.title} className="p-8 rounded-3xl bg-[#f5f0e8] flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#4a6741] text-[#faf8f5] font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <e.icon size={22} className="text-[#4a6741]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold">{e.title}</h3>
                  <p className="leading-relaxed text-[#6b6259]">{e.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-20 bg-[#f5f0e8]">
          <div className="max-w-3xl mx-auto px-6 flex flex-col gap-6">
            <h2 className="text-3xl font-serif font-bold text-balance">Quelques gestes simples au quotidien</h2>
            <p className="leading-relaxed text-[#6b6259]">
              En plus des soins, ces habitudes aident souvent a espacer les poussees et a mieux supporter les
              periodes difficiles :
            </p>
            <ul className="flex flex-col gap-3">
              {conseils.map((c) => (
                <li key={c} className="flex gap-3 leading-relaxed">
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#4a6741] shrink-0" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 p-6 rounded-2xl border border-[#c9a962]/50 bg-[#faf8f5] flex gap-4">
              <Info size={22} className="text-[#4a6741] shrink-0 mt-1" aria-hidden="true" />
              <p className="leading-relaxed text-sm">
                <strong>Important :</strong> le magnetisme est un soin complementaire. Il ne remplace pas
                l&apos;avis de votre medecin ou de votre dermatologue, et vous ne devez jamais arreter un
                traitement prescrit. Consultez rapidement si la peau suinte beaucoup, devient chaude, gonfle ou si
                de la fievre apparait.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
            <h2 className="text-3xl font-serif font-bold text-center text-balance">Ils ont fait appel a Jean-Francois</h2>
            <div className="flex flex-col gap-6">
              {temoignages.map((t) => (
                <figure key={t.name} className="p-8 rounded-3xl bg-[#f5f0e8] flex flex-col gap-4">
                  <div className="flex gap-1" aria-label="5 etoiles sur 5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={16} className="text-[#c9a962] fill-[#c9a962]" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="italic leading-relaxed text-[#6b6259]">{`"${t.text}"`}</blockquote>
                  <figcaption className="font-bold">
                    {t.name} - {t.city}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#f5f0e8]">
          <div className="max-w-3xl mx-auto px-6 flex flex-col gap-8">
            <h2 className="text-3xl font-serif font-bold text-center text-balance">Questions frequentes sur l&apos;eczema</h2>
            <div className="flex flex-col gap-4">
              {faqs.map((f) => (
                <details key={f.q} className="group p-6 rounded-2xl bg-[#faf8f5] border border-[#3d3630]/10">
                  <summary className="cursor-pointer font-bold list-none flex justify-between gap-4">
                    {f.q}
                    <span className="text-[#4a6741] group-open:rotate-45 transition-transform" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-[#6b6259]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-3xl mx-auto px-6 flex flex-col gap-6">
            <h2 className="text-2xl font-serif font-bold">A lire aussi</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {liensUtiles.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-[#3d3630]/10 hover:border-[#4a6741] hover:text-[#4a6741] transition-colors"
                  >
                    {l.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-20 bg-[#4a6741] text-[#faf8f5]">
          <div className="max-w-3xl mx-auto px-6 flex flex-col items-center text-center gap-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-balance">Envie de retrouver une peau plus apaisee ?</h2>
            <p className="text-lg leading-relaxed opacity-90">
              Decrivez votre situation en quelques lignes : Jean-Francois vous repond en general sous 2 heures.
            </p>
            <Link
              href="/demande-soin"
              className="inline-flex items-center gap-2 px-10 py-5 rounded-2xl bg-[#faf8f5] text-[#4a6741] font-bold text-lg hover:bg-[#f5f0e8] transition-colors"
            >
              Demander un soin
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <footer className="py-8 bg-[#3d3630] text-[#faf8f5]/70">
          <p className="max-w-7xl mx-auto px-6 text-center text-xs">
            SIRET : 344 616 412 00062 | TVA intracommunautaire : FR6534461641200062
          </p>
        </footer>
      </main>
    </LayoutWrapper>
  )
}
