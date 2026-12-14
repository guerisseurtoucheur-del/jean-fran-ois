import type { Metadata } from 'next'
import Link from 'next/link'
import LayoutWrapper from '@/components/LayoutWrapper'

export const metadata: Metadata = {
  title: 'Conditions générales de vente | Jean-François Magnétiseur Guérisseur',
  description:
    'Conditions générales de vente des soins énergétiques à distance sur photo et des consultations de Jean-François, magnétiseur à Alençon : tarifs, paiement, rétractation, réclamations.',
  alternates: { canonical: '/cgv' },
}

const SELLER_NAME = 'Jean-François Ousmani'
const CONTACT_EMAIL = 'contact@jean-francois-magnetiseur.com'

const OFFERS = [
  { name: 'Soin Ponctuel', detail: '1 séance de soin à distance sur photo', price: '35 €' },
  { name: 'Soin Complet', detail: '2 séances de soin à distance sur 48 heures', price: '55 €' },
  { name: 'Forfait Suivi', detail: '5 séances de soin à distance sur 2 semaines', price: '120 €' },
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-t border-stone-200 pt-10">
      <h2 className="font-serif text-2xl font-bold text-[#3d3630] text-balance">{title}</h2>
      <div className="flex flex-col gap-4 text-base leading-relaxed text-[#5c544d]">{children}</div>
    </section>
  )
}

const linkClass = 'break-all font-medium text-[#4a6741] underline underline-offset-4'

export default function CgvPage() {
  return (
    <LayoutWrapper>
      <main className="bg-[#faf8f5] py-20">
        <article className="mx-auto flex max-w-3xl flex-col gap-10 px-6">
          <header className="flex flex-col gap-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#c9a962]">
              Informations légales
            </p>
            <h1 className="font-serif text-4xl font-bold text-[#3d3630] md:text-5xl text-balance">
              Conditions générales de vente
            </h1>
            <p className="text-sm text-[#9a918a]">En vigueur au 14 décembre 2026</p>
            <p className="text-base leading-relaxed text-[#5c544d] text-pretty">
              Les présentes conditions générales de vente (CGV) s&apos;appliquent à toute commande de soin passée
              sur ce site ou auprès de Jean-François. Toute commande implique leur acceptation pleine et entière.
            </p>
          </header>

          <Section title="1. Identité du prestataire">
            <p>
              Les prestations sont proposées par {SELLER_NAME}, entrepreneur individuel, magnétiseur et praticien
              en bien-être, 6 rue du 14e Hussards, 61000 Alençon — SIRET 344 616 412 00062 — TVA
              intracommunautaire FR65 344616412.
            </p>
            <p>
              Contact : <a href="tel:0955554462" className={linkClass}>09 55 55 44 62</a> —{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </Section>

          <Section title="2. Nature des prestations">
            <p>
              Jean-François propose des soins de magnétisme et d&apos;accompagnement énergétique, soit à distance à
              partir d&apos;une photo transmise par le client, soit en consultation au cabinet à Alençon ou à
              domicile.
            </p>
            <p className="rounded-2xl border border-[#4a6741]/30 bg-[#4a6741]/5 p-5 text-[#3d3630]">
              Ces prestations relèvent exclusivement du bien-être. Elles ne constituent pas un acte médical et ne
              remplacent ni un diagnostic, ni un traitement prescrit par un médecin. Aucun résultat ne peut être
              garanti, le magnétiseur étant tenu à une obligation de moyens. Le client ne doit jamais interrompre
              ou modifier un traitement médical sans l&apos;avis de son médecin.
            </p>
          </Section>

          <Section title="3. Tarifs">
            <p>Les soins à distance sur photo sont proposés aux tarifs suivants, toutes taxes comprises (TTC) :</p>
            <ul className="flex flex-col divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-[#fffdfa]">
              {OFFERS.map((offer) => (
                <li key={offer.name} className="flex items-center justify-between gap-6 px-5 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-[#3d3630]">{offer.name}</span>
                    <span className="text-sm text-[#7a716a]">{offer.detail}</span>
                  </div>
                  <span className="font-serif text-xl font-bold text-[#4a6741]">{offer.price}</span>
                </li>
              ))}
            </ul>
            <p>
              Les consultations au cabinet ou à domicile sont proposées au don libre : le client donne le montant
              de son choix, selon ses moyens, à l&apos;issue de la séance.
            </p>
            <p>
              Le prix applicable est celui affiché sur le site au moment de la commande. Jean-François se réserve le
              droit de modifier ses tarifs à tout moment, sans effet sur les commandes déjà réglées.
            </p>
          </Section>

          <Section title="4. Commande et paiement">
            <p>
              Le client choisit sa formule sur la page{' '}
              <Link href="/demande-soin" className={linkClass}>
                Demande de soin
              </Link>
              , puis règle la totalité du prix en ligne via PayPal (compte PayPal ou carte bancaire). Le paiement
              est sécurisé par PayPal ; aucune donnée bancaire n&apos;est transmise ni conservée par Jean-François.
            </p>
            <p>
              Après le paiement, le client transmet une photo récente (visage visible) et les informations
              demandées dans le formulaire. La commande est considérée comme confirmée à réception du paiement et
              de ces éléments.
            </p>
          </Section>

          <Section title="5. Réalisation des soins">
            <p>
              Les soins à distance sont réalisés dans les jours qui suivent la confirmation de la commande, selon le
              rythme prévu par la formule choisie. Jean-François peut contacter le client par téléphone ou par
              e-mail pour préciser sa demande ou faire un retour après la séance.
            </p>
            <p>
              Le client s&apos;engage à fournir des informations exactes et une photo exploitable. Si la photo ou
              les informations ne permettent pas de réaliser le soin, Jean-François en informe le client afin
              qu&apos;il les complète.
            </p>
          </Section>

          <Section title="6. Droit de rétractation">
            <p>
              Conformément à l&apos;article L.221-18 du Code de la consommation, le client dispose d&apos;un délai de
              14 jours à compter de la commande pour exercer son droit de rétractation, sans avoir à se justifier,
              en écrivant à{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
              . Le remboursement intervient dans un délai de 14 jours, par le même moyen de paiement.
            </p>
            <p>
              Si le client demande expressément que le soin commence avant la fin de ce délai, il reconnaît que le
              droit de rétractation ne peut plus être exercé pour une prestation entièrement exécutée (article
              L.221-28 1° du Code de la consommation). Pour une formule de plusieurs séances partiellement
              réalisée, le client qui se rétracte règle uniquement les séances déjà effectuées, au prorata du prix
              de la formule (article L.221-25).
            </p>
          </Section>

          <Section title="7. Annulation et report">
            <p>
              Le client peut demander le report d&apos;un soin non encore réalisé en prévenant Jean-François par
              téléphone ou par e-mail. Pour une consultation au cabinet ou à domicile, il est demandé de prévenir au
              moins 24 heures à l&apos;avance.
            </p>
          </Section>

          <Section title="8. Réclamations et médiation">
            <p>
              Toute réclamation doit être adressée par écrit à{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>{' '}
              ou à l&apos;adresse postale indiquée ci-dessus. Jean-François s&apos;engage à y répondre dans les
              meilleurs délais afin de trouver une solution amiable.
            </p>
            <p>
              Conformément aux articles L.616-1 et R.616-1 du Code de la consommation, en cas de litige non résolu,
              le client peut recourir gratuitement à un médiateur de la consommation. Il peut également utiliser la
              plateforme européenne de règlement en ligne des litiges :{' '}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                ec.europa.eu/consumers/odr
              </a>
              .
            </p>
          </Section>

          <Section title="9. Données personnelles">
            <p>
              Les informations transmises lors de la commande (dont la photo) servent uniquement à réaliser et suivre
              les soins. Elles sont conservées 3 ans après le dernier contact et ne sont jamais cédées à des tiers.
              Le détail de leur traitement et de vos droits figure dans les{' '}
              <Link href="/politique-de-confidentialite" className={linkClass}>
                politique de confidentialité
              </Link>
              .
            </p>
          </Section>

          <Section title="10. Droit applicable">
            <p>
              Les présentes CGV sont soumises au droit français. À défaut de solution amiable, le litige sera porté
              devant le tribunal compétent selon les règles du Code de procédure civile ; le client consommateur
              peut saisir la juridiction de son lieu de domicile.
            </p>
          </Section>
        </article>
      </main>
    </LayoutWrapper>
  )
}
