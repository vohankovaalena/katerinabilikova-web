import type { Localized } from '@shared/i18n/locale';

interface PolicySection {
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
}

/** Popisuje skutečný stav webu. Při změně formuláře, hostingu nebo zavedení měření ho upravte. */
export const policySections: Localized<readonly PolicySection[]> = {
  cs: [
    {
      title: 'Jaké údaje zpracovávám a proč',
      items: [
        'Dotaz a domluva spolupráce: jméno, e-mail, telefon a to, co mi sami napíšete. Údaje potřebuji, abych vám odpověděla a připravila nabídku. Právním základem je jednání o smlouvě, u zástupců firem můj oprávněný zájem na vyřízení dotazu.',
        'Spolupráce a fakturace: kontaktní a fakturační údaje. Právním základem je plnění smlouvy a zákonné povinnosti, hlavně daňové a účetní.',
        'Provoz webu: poskytovatel hostingu zaznamenává IP adresy návštěvníků kvůli bezpečnosti. Právním základem je oprávněný zájem na bezpečném provozu webu.',
      ],
      paragraphs: [
        'Údaje mi dáváte dobrovolně, bez kontaktu na vás ale nemohu odpovědět. Citlivé údaje, například o zdraví, mi prosím do první zprávy nepište.',
      ],
    },
    {
      title: 'Jak funguje kontaktní formulář',
      paragraphs: [
        'Web zprávu z formuláře nikam neposílá ani neukládá. Jen otevře váš e-mailový program s připraveným textem a zprávu odešlete sami.',
      ],
    },
    {
      title: 'Jak dlouho údaje uchovávám',
      items: [
        'Dotazy, ze kterých spolupráce nevznikne: [doba uložení, například 12 měsíců od poslední zprávy].',
        'Údaje ke spolupráci a faktury: po dobu, kterou ukládají právní předpisy.',
      ],
    },
    {
      title: 'Komu se údaje dostanou',
      items: [
        'Google: provozuje moji e-mailovou schránku.',
        'GitHub: provozuje hosting tohoto webu.',
        '[Účetní a další příjemci, pokud je Katka využívá]',
      ],
      paragraphs: [
        'Google i GitHub mohou údaje zpracovávat také v USA. Předání se opírá o rámec EU–USA pro ochranu údajů a standardní smluvní doložky. Údaje neprodávám a nepoužívám je k automatizovanému rozhodování.',
      ],
    },
    {
      title: 'Cookies',
      paragraphs: ['Tento web nepoužívá cookies ani neměří návštěvnost.'],
    },
    {
      title: 'Jaká máte práva',
      items: [
        'získat přístup ke svým údajům a jejich kopii',
        'nechat je opravit, vymazat nebo omezit jejich zpracování',
        'vznést námitku proti zpracování na základě oprávněného zájmu',
        'získat údaje ve strojově čitelné podobě a přenést je jinam',
      ],
      paragraphs: ['Stačí mi napsat na e-mail uvedený nahoře.'],
    },
  ],
  en: [
    {
      title: 'What data I process and why',
      items: [
        'Enquiries and arranging our work: your name, email, phone number and whatever you choose to write to me. I need the data to reply and prepare an offer. The legal basis is steps taken before entering into a contract, and for company representatives my legitimate interest in handling the enquiry.',
        'Working together and invoicing: contact and billing details. The legal basis is performance of a contract and legal obligations, mainly in tax and accounting.',
        'Running the website: the hosting provider logs visitors’ IP addresses for security. The legal basis is the legitimate interest in running the website securely.',
      ],
      paragraphs: [
        'You provide the data voluntarily, but I cannot reply without your contact details. Please do not include sensitive data, such as information about your health, in your first message.',
      ],
    },
    {
      title: 'How the contact form works',
      paragraphs: [
        'The website does not send or store the message from the form. It only opens your email app with the text prepared, and you send the message yourself.',
      ],
    },
    {
      title: 'How long I keep the data',
      items: [
        'Enquiries that do not lead to working together: [retention period, for example 12 months from the last message].',
        'Data related to our work and invoices: for as long as the law requires.',
      ],
    },
    {
      title: 'Who receives the data',
      items: [
        'Google: provides my email account.',
        'GitHub: hosts this website.',
        '[Accountant and other recipients, if Katka uses any]',
      ],
      paragraphs: [
        'Google and GitHub may also process the data in the USA. The transfer relies on the EU–US Data Privacy Framework and standard contractual clauses. I do not sell your data or use it for automated decision-making.',
      ],
    },
    {
      title: 'Cookies',
      paragraphs: ['This website does not use cookies or track visits.'],
    },
    {
      title: 'Your rights',
      items: [
        'to access your data and receive a copy of it',
        'to have it corrected, erased or its processing restricted',
        'to object to processing based on legitimate interest',
        'to receive your data in a machine-readable form and transfer it elsewhere',
      ],
      paragraphs: ['Just write to the email address given above.'],
    },
  ],
};
