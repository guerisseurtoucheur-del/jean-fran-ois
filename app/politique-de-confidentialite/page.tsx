import type { Metadata } from 'next'
import Link from 'next/link'
import LayoutWrapper from '@/components/LayoutWrapper'

export const metadata: Metadata = {
  title: 'Politique de confidentialité | Jean-François Magnétiseur Guérisseur',
  description:
    'Comment Jean-François, magnétiseur à Alençon, collecte, utilise et protège vos données personnelles (photo, coordonnées, demande de soin) et comment exercer vos droits RGPD.',
  alternates: { canonical: '/politique-de-confidentialite' },
}

const CONTROLLER_NAME = 'Jean-François Ousmani'
const CONTACT_EMAIL = 'contact@jean-francois-magnetiseur.com'

const PROCESSINGS = [
  {
    purpose: 'Réaliser et suivre une demande de soin',
    data: 'Nom, prénom, e-mail, téléphone, photo, description de la demande, acceptation des CGV',
    basis: 'Exécution du contrat ; consentement explicite pour les informations liées à la santé',
  },
  {
    purpose: 'Encaisser le paiement',
    data: 'Montant, formule choisie, identifiant de transaction PayPal',
    basis: 'Exécution du contrat',
  },
  {
    purpose: 'Répondre à vos questions (téléphone, e-mail, assistant en ligne)',
    data: 'Coordonnées et contenu de vos messages',
    basis: 'Intérêt légitime à répondre aux demandes',
  },
  {
    purpose: 'Tenir la comptabilité',
    data: 'Factures et justificatifs de paiement',
    basis: 'Obligation légale',
  },
]

const RECIPIENTS = [
  { name: 'Vercel Inc.', role: 'Hébergement du site', location: 'États-Unis' },
  { name: 'Resend', role: 'Envoi des e-mails de demande de soin', location: 'États-Unis' },
  { name: 'Google (Gmail)', role: 'Réception et stockage des e-mails', location: 'Union européenne / États-Unis' },
  { name: 'Google (Gemini)', role: 'Réponses de l’assistant de discussion en ligne', location: 'États-Unis' },
  { name: 'PayPal', role: 'Paiement sécurisé', location: 'Luxembourg' },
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

export default function PrivacyPolicyPage() {
  return (
    <LayoutWrapper>
      <main className="bg-[#faf8f5] py-20">
        <article className="mx-auto flex max-w-3xl flex-col gap-10 px-6">
          <header className="flex flex-col gap-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#c9a962]">
              Informations légales
            </p>
            <h1 className="font-serif text-4xl font-bold text-[#3d3630] md:text-5xl text-balance">
              Politique de confidentialité
            </h1>
            <p className="text-sm text-[#9a918a]">En vigueur au 14 décembre 2026</p>
            <p className="text-base leading-relaxed text-[#5c544d] text-pretty">
              Cette page explique quelles données personnelles sont collectées sur ce site, pourquoi, combien de
              temps elles sont conservées et comment exercer vos droits, conformément au Règlement général sur la
              protection des données (RGPD) et à la loi Informatique et Libertés.
            </p>
          </header>

          <Section title="1. Responsable du traitement">
            <p>
              {CONTROLLER_NAME}, entrepreneur individuel, magnétiseur et praticien en bien-être, 6 rue du 14e
              Hussards, 61000 Alençon — SIRET 344 616 412 00062.
            </p>
            <p>
              Contact pour toute question sur vos données :{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>{' '}
              — <a href="tel:0955554462" className={linkClass}>09 55 55 44 62</a>
            </p>
          </Section>

          <Section title="2. Données collectées et finalités">
            <p>Seules les données nécessaires à chaque usage sont demandées :</p>
            <ul className="flex flex-col divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-[#fffdfa]">
              {PROCESSINGS.map((item) => (
                <li key={item.purpose} className="flex flex-col gap-1 px-5 py-4">
                  <span className="font-bold text-[#3d3630]">{item.purpose}</span>
                  <span className="text-sm text-[#5c544d]">
                    <span className="font-medium text-[#3d3630]">Données : </span>
                    {item.data}
                  </span>
                  <span className="text-sm text-[#7a716a]">
                    <span className="font-medium text-[#3d3630]">Base légale : </span>
                    {item.basis}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="3. Informations liées à votre santé">
            <p className="rounded-2xl border border-[#4a6741]/30 bg-[#4a6741]/5 p-5 text-[#3d3630]">
              Lorsque vous décrivez vos douleurs ou votre situation dans une demande de soin, ces informations
              peuvent concerner votre santé. Elles ne sont collectées qu&apos;avec votre consentement explicite, au
              moment où vous les transmettez, et servent uniquement à réaliser votre soin. Vous pouvez retirer ce
              consentement à tout moment en écrivant à l&apos;adresse ci-dessus ; les informations concernées sont
              alors supprimées.
            </p>
            <p>
              Votre photo est utilisée exclusivement pour le soin à distance. Elle n&apos;est jamais publiée, ni
              partagée, ni utilisée à d&apos;autres fins.
            </p>
          </Section>

          <Section title="4. Durée de conservation">
            <p>
              Les données liées aux demandes de soin et aux échanges (dont la photo) sont conservées 3 ans après le
              dernier contact, puis supprimées. Les pièces comptables sont conservées 10 ans, comme l&apos;exige le
              Code de commerce.
            </p>
          </Section>

          <Section title="5. Destinataires et sous-traitants">
            <p>
              Vos données sont destinées uniquement à Jean-François. Elles ne sont jamais vendues ni cédées. Pour
              faire fonctionner le site, certains prestataires techniques les traitent pour son compte :
            </p>
            <ul className="flex flex-col divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-[#fffdfa]">
              {RECIPIENTS.map((recipient) => (
                <li
                  key={recipient.name}
                  className="flex flex-col gap-1 px-5 py-4 md:flex-row md:items-center md:justify-between md:gap-6"
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-[#3d3630]">{recipient.name}</span>
                    <span className="text-sm text-[#7a716a]">{recipient.role}</span>
                  </div>
                  <span className="text-sm text-[#5c544d]">{recipient.location}</span>
                </li>
              ))}
            </ul>
            <p>
              Lorsque des données sont transférées hors de l&apos;Union européenne, ces prestataires s&apos;appuient
              sur le cadre de protection des données UE–États-Unis (Data Privacy Framework) ou sur les clauses
              contractuelles types de la Commission européenne.
            </p>
            <p>
              Les données bancaires sont saisies directement chez PayPal : Jean-François n&apos;y a jamais accès.
              Évitez d&apos;indiquer des informations de santé dans l&apos;assistant de discussion en ligne ; utilisez
              plutôt le formulaire de demande de soin.
            </p>
          </Section>

          <Section title="6. Cookies">
            <p>
              Ce site n&apos;utilise aucun cookie publicitaire ni outil de mesure d&apos;audience. Seuls des éléments
              strictement nécessaires à son fonctionnement peuvent être déposés (par exemple lors du paiement
              PayPal) ; ils ne nécessitent pas votre consentement.
            </p>
          </Section>

          <Section title="7. Vos droits">
            <p>
              Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation, de
              portabilité et d&apos;opposition sur vos données, ainsi que du droit de retirer votre consentement et
              de définir des directives sur leur sort après votre décès.
            </p>
            <p>
              Pour les exercer, écrivez à{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>{' '}
              ou à l&apos;adresse postale ci-dessus. Une réponse vous est apportée dans un délai d&apos;un mois.
            </p>
            <p>
              Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL :{' '}
              <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer" className={linkClass}>
                cnil.fr/fr/plaintes
              </a>
              .
            </p>
          </Section>

          <Section title="8. Sécurité">
            <p>
              Le site est servi en HTTPS et les données sont transmises de façon chiffrée. L&apos;accès aux demandes
              de soin est limité à Jean-François.
            </p>
            <p>
              Voir aussi les{' '}
              <Link href="/mentions-legales" className={linkClass}>
                mentions légales
              </Link>{' '}
              et les{' '}
              <Link href="/cgv" className={linkClass}>
                conditions générales de vente
              </Link>
              .
            </p>
          </Section>
        </article>
      </main>
    </LayoutWrapper>
  )
}
