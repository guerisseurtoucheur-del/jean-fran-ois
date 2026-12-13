import LayoutWrapper from '@/components/LayoutWrapper'
import Link from 'next/link'
import { Hand, Phone, Star, ArrowRight, MapPin, Camera, Home, Info } from 'lucide-react'

const faqs = [
  {
    q: "Qu'est-ce qu'un toucheur ?",
    a: "Un toucheur, aussi appele toucheur-guerisseur, est un guerisseur traditionnel qui soulage les maux par imposition des mains. En Normandie, notamment dans l'Orne et la Sarthe, le mot est employe depuis des generations pour designer celui qui transmet une energie de soulagement, en presence ou a distance sur photo.",
  },
  {
    q: 'Quelle est la difference entre un toucheur et un magnetiseur ?',
    a: "Les deux mots designent une pratique tres proche : soulager par transmission d'energie. Toucheur est le terme traditionnel et regional, magnetiseur le terme plus courant aujourd'hui. Le coupeur de feu, lui, est un toucheur specialise dans les brulures. Jean-Francois exerce ces trois facettes.",
  },
  {
    q: 'Un toucheur peut-il agir a distance ?',
    a: "Oui. Jean-Francois travaille aussi a distance sur photo, ce qui permet d'etre accompagne sans se deplacer, ou que l'on habite en France. C'est souvent la solution choisie pour les bebes, les personnes agees ou a mobilite reduite, et pour les urgences comme les brulures.",
  },
  {
    q: 'Comment se passe une seance au cabinet d Alencon ?',
    a: "Vous etes accueilli au calme, on prend le temps d'echanger sur ce qui vous amene, puis Jean-Francois pratique l'imposition des mains, le plus souvent sans toucher ou avec un contact tres leger, vetements gardes. La seance dure generalement entre 30 et 45 minutes.",
  },
  {
    q: 'Faut-il croire au magnetisme pour que ca fonctionne ?',
    a: "Non. Beaucoup de personnes viennent sceptiques, souvent envoyees par un proche. Il suffit d'etre ouvert et de donner des informations precises sur ce que vous ressentez.",
  },
  {
    q: 'Un toucheur remplace-t-il le medecin ?',
    a: "Non. Le toucheur intervient en complement de la medecine. Pour toute douleur nouvelle, intense ou qui dure, consultez d'abord votre medecin, et ne modifiez jamais un traitement sans son avis.",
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

const domaines = [
  { title: 'Douleurs', desc: 'Dos, sciatique, nuque, articulations, tensions musculaires, maux de tete.', href: '/magnetiseur-douleurs-dos' },
  { title: 'Brulures', desc: 'Brulures domestiques, coups de soleil, effets de la radiotherapie : le role du coupeur de feu.', href: '/coupeur-de-feu' },
  { title: 'Problemes de peau', desc: 'Eczema, psoriasis, zona, verrues.', href: '/magnetiseur-eczema' },
  { title: 'Stress et sommeil', desc: 'Anxiete, nervosite, nuits agitees, periodes de vie difficiles.', href: '/magnetiseur-stress-anxiete' },
  { title: 'Troubles digestifs', desc: 'Douleurs gastriques, ballonnements, ventre noue par le stress.', href: '/magnetiseur-douleurs-gastriques' },
  { title: 'Maux des bebes', desc: 'Poussees dentaires, coliques, pleurs du soir.', href: '/magnetiseur-coliques-bebe' },
]

const formules = [
  {
    icon: MapPin,
    title: 'Au cabinet a Alencon',
    desc: "Pour ceux qui preferent le contact direct. Seance au calme, d'environ 30 a 45 minutes, au don libre.",
  },
  {
    icon: Home,
    title: 'A domicile',
    desc: "Jean-Francois se deplace dans un rayon d'environ 30 km autour d'Alencon, dans l'Orne et le nord de la Sarthe, au don libre.",
  },
  {
    icon: Camera,
    title: 'A distance sur photo',
    desc: 'Partout en France et a l etranger, sans deplacement. Ideal pour les bebes, les personnes agees ou les urgences. Tarif fixe, paiement securise.',
  },
]

const temoignages = [
  {
    name: 'Michel, 58 ans',
    city: 'Alencon',
    text: "Je cherchais un toucheur dans l'Orne pour mes douleurs de dos. Je suis ressorti du cabinet beaucoup plus detendu et soulage. Un homme simple, a l'ecoute.",
  },
  {
    name: 'Nadine, 49 ans',
    city: 'Sarthe',
    text: "Chez nous, on a toujours consulte un toucheur. Jean-Francois perpetue cette tradition avec beaucoup de bienveillance. Mes maux de tete sont bien moins frequents.",
  },
  {
    name: 'Jerome, 41 ans',
    city: 'Le Mans',
    text: "Toucheur a distance sur photo, j'etais sceptique. Le resultat sur mon eczema m'a fait changer d'avis. Je le recommande autour de moi.",
  },
]

export default function ToucheurPage() {
  return (
    <LayoutWrapper>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="min-h-screen bg-[#faf8f5] text-[#3d3630]">
        <section className="py-20 md:py-28 bg-[#f5f0e8]">
          <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#4a6741]/30 bg-[#faf8f5] text-[#4a6741] text-xs font-bold uppercase tracking-widest">
              <Hand size={14} aria-hidden="true" />
              Tradition normande
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-balance leading-tight">
              Toucheur guerisseur a Alencon, dans l&apos;Orne et la Sarthe
            </h1>
            <p className="text-lg md:text-xl text-[#6b6259] leading-relaxed text-pretty max-w-2xl">
              Jean-Francois perpetue l&apos;art du toucheur, ce savoir transmis de generation en generation en
              Normandie. Il vous recoit au cabinet d&apos;Alencon, se deplace a domicile, ou vous accompagne a
              distance sur photo partout en France.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/demande-soin"
                className="px-8 py-4 rounded-2xl bg-[#4a6741] text-[#faf8f5] font-bold flex items-center justify-center gap-2 hover:bg-[#3a5233] transition-colors"
              >
                Demander un soin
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
            <h2 className="text-3xl font-serif font-bold text-balance">Qu&apos;est-ce qu&apos;un toucheur ?</h2>
            <p className="leading-relaxed text-[#6b6259]">
              Dans les campagnes normandes, on ne disait pas &quot;magnetiseur&quot; : on allait voir &quot;le
              toucheur&quot;. C&apos;etait la personne du village, ou du village d&apos;a cote, que l&apos;on
              consultait pour une brulure, une entorse, un zona ou un bebe qui faisait ses dents. Le don se
              transmettait souvent dans la famille, et le toucheur ne demandait rien d&apos;autre qu&apos;un
              merci ou ce que l&apos;on voulait bien donner.
            </p>
            <p className="leading-relaxed text-[#6b6259]">
              Le toucheur soulage par imposition des mains : il pose ses mains sur ou au-dessus de la zone
              douloureuse et transmet une energie de soulagement. Dans l&apos;Orne et la Sarthe, cette tradition est
              restee tres vivante, et beaucoup de familles ont encore &quot;leur&quot; toucheur.
            </p>
            <p className="leading-relaxed text-[#6b6259]">
              Jean-Francois exerce cet art depuis plus de 20 ans. Il a garde l&apos;esprit de la tradition
              (l&apos;ecoute, la simplicite, le don libre au cabinet) tout en proposant aussi le soin a distance sur
              photo, pour ceux qui habitent loin ou ne peuvent pas se deplacer.
            </p>
          </div>
        </section>

        <section className="py-20 bg-[#f5f0e8]">
          <div className="max-w-3xl mx-auto px-6 flex flex-col gap-6">
            <h2 className="text-3xl font-serif font-bold text-balance">Toucheur, magnetiseur, coupeur de feu : quelle difference ?</h2>
            <dl className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <dt className="font-bold text-[#4a6741]">Le toucheur</dt>
                <dd className="leading-relaxed text-[#6b6259]">
                  Le mot traditionnel, surtout utilise en Normandie et dans l&apos;Ouest. Il insiste sur le geste :
                  l&apos;imposition des mains.
                </dd>
              </div>
              <div className="flex flex-col gap-2">
                <dt className="font-bold text-[#4a6741]">Le magnetiseur</dt>
                <dd className="leading-relaxed text-[#6b6259]">
                  Le terme le plus courant aujourd&apos;hui partout en France. Il designe la meme pratique de
                  transmission d&apos;energie.
                </dd>
              </div>
              <div className="flex flex-col gap-2">
                <dt className="font-bold text-[#4a6741]">Le coupeur de feu</dt>
                <dd className="leading-relaxed text-[#6b6259]">
                  Un toucheur specialise dans les brulures : brulures du quotidien, coups de soleil, et effets de la
                  radiotherapie. Voir la page{' '}
                  <Link href="/coupeur-de-feu" className="underline underline-offset-4 text-[#4a6741]">
                    coupeur de feu
                  </Link>
                  .
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6 flex flex-col gap-12">
            <h2 className="text-3xl font-serif font-bold text-center text-balance">Pour quoi consulte-t-on un toucheur ?</h2>
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {domaines.map((d) => (
                <li key={d.title}>
                  <Link
                    href={d.href}
                    className="h-full p-8 rounded-3xl bg-[#f5f0e8] border border-transparent hover:border-[#4a6741] transition-colors flex flex-col gap-3"
                  >
                    <h3 className="text-xl font-serif font-bold text-[#4a6741]">{d.title}</h3>
                    <p className="leading-relaxed text-[#6b6259]">{d.desc}</p>
                    <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold">
                      En savoir plus
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-20 bg-[#f5f0e8]">
          <div className="max-w-6xl mx-auto px-6 flex flex-col gap-12">
            <div className="flex flex-col gap-4 items-center text-center">
              <h2 className="text-3xl font-serif font-bold text-balance">Trois facons de consulter</h2>
              <p className="leading-relaxed text-[#6b6259] max-w-2xl">
                Que vous habitiez Alencon, Mamers, Argentan, Le Mans ou a l&apos;autre bout de la France, il existe une
                formule adaptee.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {formules.map((f) => (
                <article key={f.title} className="p-8 rounded-3xl bg-[#faf8f5] border border-[#3d3630]/10 flex flex-col gap-4">
                  <f.icon size={26} className="text-[#4a6741]" aria-hidden="true" />
                  <h3 className="text-xl font-bold">{f.title}</h3>
                  <p className="leading-relaxed text-[#6b6259]">{f.desc}</p>
                </article>
              ))}
            </div>
            <div className="p-6 rounded-2xl border border-[#c9a962]/50 bg-[#faf8f5] flex gap-4 max-w-3xl mx-auto">
              <Info size={22} className="text-[#4a6741] shrink-0 mt-1" aria-hidden="true" />
              <p className="leading-relaxed text-sm">
                <strong>Important :</strong> le toucheur intervient en complement de la medecine, jamais a sa place.
                Pour une douleur nouvelle, intense ou qui dure, consultez d&apos;abord votre medecin, et
                n&apos;arretez jamais un traitement sans son avis.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
            <h2 className="text-3xl font-serif font-bold text-center text-balance">Ce qu&apos;en disent les personnes accompagnees</h2>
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
            <h2 className="text-3xl font-serif font-bold text-center text-balance">Questions frequentes</h2>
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

        <section className="py-20 bg-[#4a6741] text-[#faf8f5]">
          <div className="max-w-3xl mx-auto px-6 flex flex-col items-center text-center gap-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-balance">Consulter un toucheur guerisseur</h2>
            <p className="text-lg leading-relaxed opacity-90">
              Au cabinet d&apos;Alencon, a domicile dans l&apos;Orne et la Sarthe, ou a distance sur photo partout en
              France. Reponse en general sous 2 heures.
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
