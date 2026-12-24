import type { Metadata } from 'next'

import { cookies } from 'next/headers'

import { languageCookieName, normalizeLanguage, type AppLanguage } from '@/lib/i18n'

export const metadata: Metadata = {
  alternates: { canonical: '/privacy' },
  description: 'How SAGI (Active Solidarity Ltd.) collects, uses, shares and protects personal information.',
  title: 'Privacy Policy | SAGI'
}

const contactEmail = 'info@sagiusa.org'
const effectiveDate = { en: 'December 24, 2026', fr: '24 décembre 2026' }

type Section = { heading: string; paragraphs?: string[]; items?: string[] }

const content: Record<AppLanguage, { title: string; intro: string[]; sections: Section[]; effective: string }> = {
  en: {
    effective: `Effective date: ${effectiveDate.en}`,
    intro: [
      'SAGI is operated by Active Solidarity Ltd. ("SAGI", "we", "us"). SAGI helps member associations organize shared contributions that support families when a member passes away.',
      'This policy explains what personal information we collect through the SAGI website (www.mysagi.org) and the SAGI mobile apps, why we collect it, who we share it with, and the choices you have.'
    ],
    sections: [
      {
        heading: 'Who uses SAGI',
        paragraphs: [
          'SAGI accounts are used by association delegates, who manage their group’s members, and by SAGI administrators. Members do not usually have their own accounts: their delegate enters and updates their information.'
        ]
      },
      {
        heading: 'Information we collect',
        items: [
          'Account and delegate details: email address used to sign in, association name and 4-letter code, and the names, phone numbers and email addresses of the association’s delegates.',
          'Member records: first, middle and last names, date of birth, country of residence, matriculation number, membership status and dates, recommending delegate, and the name of the member’s beneficiary.',
          'Death announcements and documentation: date and place of death, country of death, the name and phone number of a family contact, and documents uploaded to support a case, such as death certificates, identity cards, passports or visa pages, travel tickets, funeral home invoices, funeral programs and photographs of the deceased.',
          'Payment records: amounts sent for registrations and contributions, payment dates, verification status and any proof of payment uploaded (for example a receipt or screenshot). Payments are made outside SAGI, for example by Zelle or bank transfer. SAGI does not collect or store card or bank account numbers.',
          'Requests and messages: name change and member transfer requests, issue notes, messages between delegates and SAGI, and any attachments.',
          'Activity records: a log of important actions taken in the dashboard (for example who announced a death or verified a payment), kept for accountability.',
          'Device and technical information: if you turn on notifications, the notification address your browser or phone provides; basic technical data such as browser type and IP address handled by our hosting and sign-in providers; and small settings stored in your browser (see Cookies below).'
        ]
      },
      {
        heading: 'How we use information',
        items: [
          'To keep membership records and confirm who is eligible for support.',
          'To calculate, track and verify registration fees and monthly contributions for each association.',
          'To review death documentation and organize support for families.',
          'To contact delegates by email, WhatsApp, phone or app notifications about contributions, deaths, documents and account matters.',
          'To secure the service, prevent misuse, fix problems and keep an audit trail of important actions.',
          'To meet legal, accounting and record-keeping obligations.'
        ]
      },
      {
        heading: 'Who can see the information',
        paragraphs: [
          'Delegates can see and manage the records of their own association. SAGI administrators can see records for all associations so they can verify payments and documents. Contribution summaries shared with associations show the deceased member’s name and amounts, not their documents.',
          'We do not sell personal information, and we do not use it for advertising.'
        ]
      },
      {
        heading: 'Service providers',
        paragraphs: ['We rely on trusted companies that process information on our behalf, only to run SAGI:'],
        items: [
          'Vercel: website and app hosting.',
          'Neon: database hosting.',
          'Clerk: sign-in and account security.',
          'Cloudinary: secure storage of uploaded documents and images.',
          'Resend and Google Workspace: sending and receiving email.',
          'Google, Apple and Mozilla push services: delivering notifications you have turned on.'
        ]
      },
      {
        heading: 'Other sharing',
        paragraphs: [
          'We may share information when required by law, to respond to valid legal requests, to protect the rights and safety of members, families or SAGI, or as part of a reorganization of Active Solidarity Ltd., in which case this policy will continue to apply.'
        ]
      },
      {
        heading: 'Cookies and browser storage',
        paragraphs: [
          'SAGI uses only the cookies and browser storage it needs to work: cookies that keep you signed in (set by Clerk), a cookie remembering your language, a cookie remembering whether the side menu is open, and saved table filters. We do not use advertising or tracking cookies.'
        ]
      },
      {
        heading: 'Notifications',
        paragraphs: [
          'Notifications are off until you turn them on with the bell button. You can turn them off at any time with the same button or in your phone or browser settings.'
        ]
      },
      {
        heading: 'How long we keep information',
        paragraphs: [
          'We keep member, death and payment records for as long as an association participates in SAGI and afterwards for as long as needed to settle contributions, resolve disputes and meet legal and accounting requirements. Notification addresses are deleted when you turn notifications off or when they stop working.'
        ]
      },
      {
        heading: 'Security',
        paragraphs: [
          'Information is sent over encrypted connections (HTTPS), dashboard access requires signing in, and access to records is limited by role. No system is perfectly secure, so please keep your sign-in email account safe and tell us right away if you suspect unauthorized access.'
        ]
      },
      {
        heading: 'Your choices and rights',
        items: [
          'Delegates can view and correct their association’s information in the dashboard.',
          'You can delete your sign-in account from the account menu (your profile picture, then Manage account, then Security). Records needed for contributions already made may be kept as described above.',
          `Members and families can ask their delegate, or contact us at ${contactEmail}, to access, correct or delete their information. Depending on where you live, you may have additional rights under local law, and we will respond within a reasonable time.`
        ]
      },
      {
        heading: 'Children',
        paragraphs: ['SAGI accounts are for adult delegates. We do not knowingly allow children to create accounts.']
      },
      {
        heading: 'Changes to this policy',
        paragraphs: [
          'We may update this policy. When we do, we will change the effective date above and, for important changes, let delegates know.'
        ]
      },
      {
        heading: 'Contact us',
        paragraphs: [`For privacy questions or requests, email ${contactEmail}.`]
      }
    ],
    title: 'Privacy Policy'
  },
  fr: {
    effective: `Date d’entrée en vigueur : ${effectiveDate.fr}`,
    intro: [
      'SAGI est exploité par Active Solidarity Ltd. (« SAGI », « nous »). SAGI aide les associations membres à organiser des contributions communes pour soutenir les familles lorsqu’un membre décède.',
      'Cette politique explique quelles informations personnelles nous collectons via le site SAGI (www.mysagi.org) et les applications mobiles SAGI, pourquoi nous les collectons, avec qui nous les partageons et quels choix vous avez.'
    ],
    sections: [
      {
        heading: 'Qui utilise SAGI',
        paragraphs: [
          'Les comptes SAGI sont utilisés par les délégués des associations, qui gèrent les membres de leur groupe, et par les administrateurs de SAGI. Les membres n’ont généralement pas de compte : leur délégué saisit et met à jour leurs informations.'
        ]
      },
      {
        heading: 'Informations collectées',
        items: [
          'Compte et délégués : adresse e-mail de connexion, nom et code à 4 lettres de l’association, ainsi que les noms, numéros de téléphone et adresses e-mail des délégués.',
          'Dossiers des membres : prénom, autres prénoms et nom, date de naissance, pays de résidence, numéro de matricule, statut et dates d’adhésion, délégué recommandant et nom du bénéficiaire.',
          'Annonces de décès et documents : date et lieu du décès, pays du décès, nom et téléphone d’un contact familial, et documents téléversés pour le dossier, comme les actes de décès, cartes d’identité, passeports ou pages de visa, billets de voyage, factures et programmes funéraires, et photos du défunt.',
          'Paiements : montants envoyés pour les inscriptions et les contributions, dates, statut de vérification et preuves de paiement téléversées (reçu ou capture d’écran). Les paiements se font en dehors de SAGI, par exemple par Zelle ou virement. SAGI ne collecte ni ne conserve de numéros de carte ou de compte bancaire.',
          'Demandes et messages : demandes de changement de nom et de transfert de membre, notes, messages entre délégués et SAGI, et pièces jointes.',
          'Historique d’activité : un journal des actions importantes effectuées dans le tableau de bord (par exemple qui a annoncé un décès ou vérifié un paiement), conservé pour la transparence.',
          'Appareil et données techniques : si vous activez les notifications, l’adresse de notification fournie par votre navigateur ou téléphone ; des données techniques de base comme le type de navigateur et l’adresse IP traitées par nos prestataires d’hébergement et de connexion ; et de petits réglages enregistrés dans votre navigateur (voir Cookies ci-dessous).'
        ]
      },
      {
        heading: 'Utilisation des informations',
        items: [
          'Tenir les dossiers des membres et confirmer qui peut bénéficier du soutien.',
          'Calculer, suivre et vérifier les frais d’inscription et les contributions mensuelles de chaque association.',
          'Examiner les documents de décès et organiser le soutien aux familles.',
          'Contacter les délégués par e-mail, WhatsApp, téléphone ou notifications au sujet des contributions, des décès, des documents et du compte.',
          'Sécuriser le service, prévenir les abus, corriger les problèmes et garder une trace des actions importantes.',
          'Respecter nos obligations légales, comptables et de conservation des dossiers.'
        ]
      },
      {
        heading: 'Qui peut voir les informations',
        paragraphs: [
          'Les délégués voient et gèrent les dossiers de leur propre association. Les administrateurs de SAGI voient les dossiers de toutes les associations afin de vérifier les paiements et les documents. Les tableaux de contribution partagés avec les associations indiquent le nom du membre décédé et les montants, pas ses documents.',
          'Nous ne vendons pas les informations personnelles et ne les utilisons pas à des fins publicitaires.'
        ]
      },
      {
        heading: 'Prestataires de services',
        paragraphs: [
          'Nous faisons appel à des entreprises de confiance qui traitent les informations pour notre compte, uniquement pour faire fonctionner SAGI :'
        ],
        items: [
          'Vercel : hébergement du site et de l’application.',
          'Neon : hébergement de la base de données.',
          'Clerk : connexion et sécurité des comptes.',
          'Cloudinary : stockage sécurisé des documents et images téléversés.',
          'Resend et Google Workspace : envoi et réception des e-mails.',
          'Services de notification de Google, Apple et Mozilla : envoi des notifications que vous avez activées.'
        ]
      },
      {
        heading: 'Autres partages',
        paragraphs: [
          'Nous pouvons partager des informations lorsque la loi l’exige, pour répondre à des demandes légales valides, pour protéger les droits et la sécurité des membres, des familles ou de SAGI, ou dans le cadre d’une réorganisation d’Active Solidarity Ltd., auquel cas cette politique continuera de s’appliquer.'
        ]
      },
      {
        heading: 'Cookies et stockage du navigateur',
        paragraphs: [
          'SAGI utilise uniquement les cookies et le stockage nécessaires à son fonctionnement : cookies de connexion (déposés par Clerk), un cookie pour la langue, un cookie pour l’état du menu latéral et les filtres de tableaux enregistrés. Nous n’utilisons pas de cookies publicitaires ou de suivi.'
        ]
      },
      {
        heading: 'Notifications',
        paragraphs: [
          'Les notifications sont désactivées tant que vous ne les activez pas avec le bouton cloche. Vous pouvez les désactiver à tout moment avec ce même bouton ou dans les réglages de votre téléphone ou navigateur.'
        ]
      },
      {
        heading: 'Durée de conservation',
        paragraphs: [
          'Nous conservons les dossiers des membres, des décès et des paiements tant qu’une association participe à SAGI, puis aussi longtemps que nécessaire pour régler les contributions, résoudre les litiges et respecter les exigences légales et comptables. Les adresses de notification sont supprimées lorsque vous désactivez les notifications ou lorsqu’elles ne fonctionnent plus.'
        ]
      },
      {
        heading: 'Sécurité',
        paragraphs: [
          'Les informations sont transmises par des connexions chiffrées (HTTPS), l’accès au tableau de bord nécessite une connexion et l’accès aux dossiers est limité selon le rôle. Aucun système n’est parfaitement sûr : protégez votre adresse e-mail de connexion et prévenez-nous immédiatement si vous soupçonnez un accès non autorisé.'
        ]
      },
      {
        heading: 'Vos choix et vos droits',
        items: [
          'Les délégués peuvent consulter et corriger les informations de leur association dans le tableau de bord.',
          'Vous pouvez supprimer votre compte de connexion depuis le menu du compte (votre photo de profil, puis Gérer le compte, puis Sécurité). Les dossiers nécessaires aux contributions déjà effectuées peuvent être conservés comme indiqué ci-dessus.',
          `Les membres et les familles peuvent demander à leur délégué, ou nous écrire à ${contactEmail}, pour consulter, corriger ou supprimer leurs informations. Selon votre lieu de résidence, vous pouvez disposer de droits supplémentaires prévus par la loi locale, et nous répondrons dans un délai raisonnable.`
        ]
      },
      {
        heading: 'Enfants',
        paragraphs: [
          'Les comptes SAGI sont destinés aux délégués adultes. Nous ne permettons pas sciemment à des enfants de créer un compte.'
        ]
      },
      {
        heading: 'Modifications de cette politique',
        paragraphs: [
          'Nous pouvons mettre à jour cette politique. Dans ce cas, nous modifierons la date ci-dessus et, pour les changements importants, nous en informerons les délégués.'
        ]
      },
      {
        heading: 'Nous contacter',
        paragraphs: [`Pour toute question ou demande liée à la confidentialité, écrivez à ${contactEmail}.`]
      }
    ],
    title: 'Politique de confidentialité'
  }
}

const PrivacyPolicyPage = async () => {
  const cookieStore = await cookies()
  const language = normalizeLanguage(cookieStore.get(languageCookieName)?.value)
  const copy = content[language]

  return (
    <article className='mx-auto w-full max-w-3xl px-6 py-10 sm:py-14' lang={language}>
      <h1 className='text-3xl font-semibold sm:text-4xl'>{copy.title}</h1>
      <p className='text-muted-foreground mt-2 text-sm'>{copy.effective}</p>

      <div className='mt-6 grid gap-4 leading-relaxed'>
        {copy.intro.map(paragraph => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {copy.sections.map(section => (
        <section key={section.heading} className='mt-8'>
          <h2 className='text-xl font-semibold'>{section.heading}</h2>
          {section.paragraphs?.map(paragraph => (
            <p key={paragraph} className='mt-3 leading-relaxed'>
              {paragraph}
            </p>
          ))}
          {section.items ? (
            <ul className='mt-3 grid list-disc gap-2 pl-5 leading-relaxed'>
              {section.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <p className='mt-10 text-sm'>
        <a className='text-primary font-semibold underline underline-offset-4' href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
      </p>
    </article>
  )
}

export default PrivacyPolicyPage
