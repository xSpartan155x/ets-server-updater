import { Container, PageHeader } from '../components/ui.jsx'
import { ISSUES_URL } from '../lib/site.js'
import { useT } from '../lib/i18n.jsx'

export default function Privacy() {
  const t = useT()
  const link = 'text-orange-700 underline dark:text-orange-400'
  const out = (href, text) => <a href={href} target="_blank" rel="noreferrer" className={link}>{text}</a>
  const parts = [
    [t('Cosa raccoglie questo sito', 'What this site collects'), t(
      'Niente cookie, niente statistiche, niente pubblicità, niente moduli. Il browser ricorda solo tema e lingua: restano sul tuo dispositivo e servono a mostrare il sito come lo hai scelto.',
      'No cookies, no analytics, no ads, no forms. Your browser only remembers theme and language: they stay on your device and are used to show the site the way you chose.',
    )],
    ['GitHub', t(
      <>Il sito è ospitato su GitHub Pages. Per mostrare versioni e novità, il browser chiede l'elenco delle release a GitHub, da cui arriva anche l'immagine del profilo. GitHub riceve quindi l'indirizzo IP e lo registra per motivi di sicurezza, secondo la {out('https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement', 'sua informativa')}.</>,
      <>The site is hosted on GitHub Pages. To show versions and news, your browser asks GitHub for the list of releases, and the profile picture comes from there too. GitHub therefore receives your IP address and logs it for security, under {out('https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement', 'its privacy statement')}.</>,
    )],
    [t('Donazioni', 'Donations'), t(
      <>Il pulsante Ko-fi è un semplice collegamento: finché non lo apri, Ko-fi non riceve nulla. Il pagamento avviene sul sito di Ko-fi, secondo le {out('https://more.ko-fi.com/privacy', 'sue regole sulla privacy')}. La donazione è facoltativa e non dà diritto a funzioni o assistenza.</>,
      <>The Ko-fi button is a plain link: until you open it, Ko-fi receives nothing. Payment happens on Ko-fi, under {out('https://more.ko-fi.com/privacy', 'its privacy rules')}. Donating is optional and gives no right to features or support.</>,
    )],
    [t('Il programma', 'The program'), t(
      'È distribuito con licenza MIT, senza garanzie. Token e impostazioni restano sul tuo PC; il programma contatta GitHub e Steam per fare il suo lavoro.',
      'It is distributed under the MIT License, with no warranty. Tokens and settings stay on your PC; the program contacts GitHub and Steam to do its job.',
    )],
    [t('Marchi', 'Trademarks'), t(
      'Euro Truck Simulator 2 e American Truck Simulator sono marchi di SCS Software. Steam è un marchio di Valve Corporation. Questo progetto non è affiliato né approvato da loro: i nomi servono solo a dire con cosa funziona.',
      'Euro Truck Simulator 2 and American Truck Simulator are trademarks of SCS Software. Steam is a trademark of Valve Corporation. This project is not affiliated with or endorsed by them: the names only say what it works with.',
    )],
    [t('Contatti', 'Contact'), t(
      <>Per domande o richieste sui dati apri una {out(ISSUES_URL, 'segnalazione su GitHub')}. È pubblica: non scriverci dati personali.</>,
      <>For questions or data requests open an {out(ISSUES_URL, 'issue on GitHub')}. It is public: do not write personal data in it.</>,
    )],
  ]
  return (
    <>
      <PageHeader title={t('Privacy e note legali', 'Privacy and legal notes')}>
        {t('In breve: questo sito non ti segue e non ti chiede dati.', 'In short: this site does not track you and does not ask for your data.')}
      </PageHeader>
      <Container className="max-w-3xl space-y-10 py-16">
        {parts.map(([title, text]) => (
          <section key={title}>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">{text}</p>
          </section>
        ))}
      </Container>
    </>
  )
}
