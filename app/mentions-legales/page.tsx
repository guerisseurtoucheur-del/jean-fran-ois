import type { Metadata } from 'next'
import LayoutWrapper from '@/components/LayoutWrapper'

export const metadata: Metadata = {
  title: 'Mentions légales | Jean-François Magnétiseur Guérisseur',
  description:
    "Mentions légales du site de Jean-François, magnétiseur guérisseur à Alençon : éditeur, hébergeur, médiation, propriété intellectuelle et données personnelles.",
  alternates: { canonical: '/mentions-legales' },
}

const PUBLISHER_NAME = 'Jean-François [Nom de famille]'
const CONTACT_EMAIL = 'contact@jean-francois-magnetiseur.com'

function ToComplete({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded bg-[#c9a962]/25 px-1 text-[#3d3630]">{children}</mark>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-t border-stone-200 pt-10">
      <h2 className="font-serif text-2xl font-bold text-[#3d3630] text-balance">{title}</h2>
      <div className="flex flex-col gap-4 text-base leading-relaxed text-[#5c544d]">{children}</div>
    </section>
  )
}

function InfoList({ items }: { items: { label: string; value: React.ReactNode }[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-[14rem_1fr]">
      {items.map((item) => (
        <div key={item.label} className="contents">
          <dt className="text-xs font-bold uppercase tracking-[0.15em] text-[#4a6741] sm:pt-1">
            {item.label}
          </dt>
          <dd className="text-[#3d3630]">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function MentionsLegalesPage() {
  return (
    <LayoutWrapper>
      <main className="bg-[#faf8f5] py-20">
        <article className="mx-auto flex max-w-3xl flex-col gap-10 px-6">
          <header className="flex flex-col gap-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#c9a962]">
              Informations légales
            </p>
            <h1 className="font-serif text-4xl font-bold text-[#3d3630] md:text-5xl text-balance">
              Mentions légales
            </h1>
            <p className="text-sm text-[#9a918a]">
              En vigueur au <ToComplete>[date de mise en ligne]</ToComplete>
            </p>
            <p className="text-base leading-relaxed text-[#5c544d] text-pretty">
              Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
              l&apos;économie numérique (LCEN), il est précisé aux utilisateurs de ce site l&apos;identité des
              différents intervenants dans le cadre de sa réalisation et de son suivi.
            </p>
          </header>

          <Section title="1. Éditeur du site">
            <InfoList
              items={[
                { label: 'Nom et prénom', value: <ToComplete>{PUBLISHER_NAME}</ToComplete> },
                {
                  label: 'Statut',
                  value: 'Entrepreneur individuel — magnétiseur, praticien en bien-être',
                },
                { label: 'Adresse', value: '6 rue du 14e Hussards, 61000 Alençon' },
                { label: 'SIRET', value: '344 616 412 00062' },
                { label: 'TVA intracommunautaire', value: 'FR65 344616412' },
                {
                  label: 'Téléphone',
                  value: (
                    <a href="tel:0955554462" className="underline underline-offset-4 hover:text-[#4a6741]">
                      09 55 55 44 62
                    </a>
                  ),
                },
                {
                  label: 'E-mail',
                  value: (
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="break-all underline underline-offset-4 hover:text-[#4a6741]"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  ),
                },
                {
                  label: 'Directeur de la publication',
                  value: <ToComplete>{PUBLISHER_NAME}</ToComplete>,
                },
              ]}
            />
          </Section>

          <Section title="2. Hébergement">
            <InfoList
              items={[
                { label: 'Hébergeur', value: 'Vercel Inc.' },
                { label: 'Adresse', value: '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis' },
                {
                  label: 'Site internet',
                  value: (
                    <a
                      href="https://vercel.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-[#4a6741]"
                    >
                      vercel.com
                    </a>
                  ),
                },
              ]}
            />
          </Section>

          <Section title="3. Nature des prestations et avertissement médical">
            <p>
              Les séances de magnétisme et d&apos;accompagnement énergétique proposées s&apos;inscrivent
              exclusivement dans une démarche de bien-être, de relaxation et de rééquilibrage énergétique.
            </p>
            <p className="rounded-2xl border border-[#4a6741]/30 bg-[#4a6741]/5 p-5 text-[#3d3630]">
              Elles ne constituent en aucun cas un acte médical et ne se substituent ni à une consultation, ni à
              un diagnostic, ni à un traitement prescrit par un médecin ou tout autre professionnel de santé. Ne
              jamais interrompre ou modifier un traitement médical en cours sans l&apos;avis préalable de son
              médecin traitant.
            </p>
          </Section>

          <Section title="4. Médiation de la consommation">
            <p>
              Conformément aux articles L.616-1 et R.616-1 du Code de la consommation, en cas de litige non
              résolu directement avec l&apos;éditeur, tout client particulier a le droit de recourir gratuitement
              à un médiateur de la consommation en vue de la résolution amiable du litige.
            </p>
            <InfoList
              items={[
                { label: 'Médiateur désigné', value: <ToComplete>[Nom du médiateur]</ToComplete> },
                { label: 'Site internet', value: <ToComplete>[Site du médiateur]</ToComplete> },
                { label: 'Adresse postale', value: <ToComplete>[Adresse du médiateur]</ToComplete> },
              ]}
            />
          </Section>

          <Section title="5. Propriété intellectuelle">
            <p>
              L&apos;ensemble des éléments figurant sur ce site (textes, photographies, illustrations, logos,
              mise en page) est protégé par les dispositions du Code de la propriété intellectuelle. Toute
              reproduction, représentation, modification ou adaptation totale ou partielle de ces éléments, sans
              l&apos;autorisation écrite préalable de l&apos;éditeur, est interdite.
            </p>
          </Section>

          <Section title="6. Données personnelles (RGPD) et cookies">
            <p>
              Les informations recueillies via le formulaire de contact ou de demande de soin (nom, prénom, date
              de naissance, téléphone, adresse e-mail, photo, message) sont utilisées uniquement par
              l&apos;éditeur afin de répondre aux demandes et d&apos;assurer le suivi des séances.
            </p>
            <p>
              Elles sont conservées pendant une durée maximale de{' '}
              <ToComplete>[ex. : 3 ans après le dernier contact]</ToComplete> et ne sont jamais cédées ni vendues
              à des tiers.
            </p>
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi « Informatique
              et Libertés », vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement et
              d&apos;opposition concernant vos données, que vous pouvez exercer à tout moment en écrivant à{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="break-all font-medium text-[#4a6741] underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
              . En cas de difficulté, vous pouvez introduire une réclamation auprès de la{' '}
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#4a6741] underline underline-offset-4"
              >
                CNIL
              </a>
              .
            </p>
            <p>Ce site utilise uniquement des cookies techniques nécessaires à son bon fonctionnement.</p>
          </Section>
        </article>
      </main>
    </LayoutWrapper>
  )
}
