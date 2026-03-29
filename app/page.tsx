import Image from "next/image";

const projects = [
  {
    title: "KOKAMBA (ERP SaaS)",
    desc: "ERP en SaaS pour la gestion d’entreprise en Afrique (RH, gestion interne).Kokamba est une solution de gestion d'entreprise innovante développée par des ingénieurs congolais. Lancé en juillet 2023, ce logiciel SaaS (Software as a Service) se distingue par sa simplicité d'utilisation, son adaptabilité et sa capacité à répondre aux défis uniques des entreprises locales. Kokamba s'adresse aux organisations qui cherchent à simplifier la gestion d'activités complexes tout en respectant les normes comptables et fiscales spécifiques telles que SYSCOHADA, SYCEBNL, PCG et IFRS.",
    tech: "Express js • Vue js • API de Paiement (Paypal , Stripe ,LygosPay) ",
    img: "/kokamba.png",
    demo: "https://kokamba.com/",
  },
  {
    title: "KHAZAD",
    desc: "Le projet est un SAS qui améliore la communication digitale. Les fonctionnalités phares :<br/>1• Exploitation des API des Réseaux Sociaux [FaceBook, Twitter (X), LinkedIn, Intagram, YouTube] pour en faire des statistiques, pour la prise de décisions.<br/>2• Publication sur tous les RS ciblés en 1 seul clic ou de façon planifiée.<br/>3• Intégration du système de gestion d'abonnement client via Stripe avec prélèvement automatique de fonds",
    tech: "PHP • JS • APIs sociales • Stripe",
    img: "/khazad.png",
    demo: "https://www.khazad.fr/"
  },
  {
    title: "ASSU-RISK",
    desc: "CRM pour une agence d'assurance française  permettant de gérer son activité. Parmi les fonctionnalités phares, un utilisateur peut à travers son compte : <br/>• Gérer les factures , bulletins de paie et relevés bancaires.<br/>• Faire des paiements en ligne par carte visa, virement bancaire.<br/>• Signer électroniquement des documents en ligne .<br/> • Lancer et recevoir des appels téléphoniques en ligne.<br/>• Lancer des campagnes d'envoi d'emails auprès des prospects.<br/>• Consulter la comptabilité générale de toute l'agence.<br/> • Récupérer les informations de toutes les sociétés via leur numéro de siren et les intégrer dans son compte.",
    tech: "Laravel • APIs de Paiement (Stancer) • CRM • Yousign • Ringover . • Gmail API",
    img: "/assurisk.png",
    demo: "https://www.assur-risque.fr/",
    github: "#",
  },

  {
    title : "NEXT GESTION SCOLAIRE",
    desc : "Application de gestion scolaire pour une école privée en Afrique. L'application permet de gérer : <br/> • Les inscriptions, les notes et bulletins scolaires , <br/> • Les emplois du temps et les communications avec les parents.<br/> • La comptabilité et facturation des élèves , <br/> • Les ressources pédagogiques en ligne.<br/> • Les événements scolaires et les notifications aux parents.<br/> • L'archivage des données se fait de manière sécurisée pour garantir la confidentialité des informations des élèves et du personnel.",
    img: "/next.png",
    tech: "Php  • Js • MySQL • PostgreSQL • MySQL ",
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">
      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        <h1 className="text-4xl md:text-6xl font-bold">Bikoumou Ramael</h1>
        <p className="mt-4 text-blue-400 text-xl">Développeur Full Stack Senior</p>
        <p className="mt-4 text-gray-400 max-w-xl">
          +7 ans d’expérience dans la conception d’applications web performantes, sécurisées et scalables.
        </p>

        <div className="flex gap-4 mt-6 flex-wrap justify-center">
          <a href="#projects" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl transition">
            Voir mes projets
          </a>

          <a
            href="/CV.pdf"
            download
            className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-2xl transition"
          >
            Télécharger mon CV
          </a>

          <a
            href="https://www.linkedin.com/in/ramael-bikoumou-d%C3%A9veloppeur-back-end-senior/"
            target="_blank"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-2xl transition"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* IMPACT */}
      <section className="px-6 py-16 bg-gray-800">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition">
            <h3 className="text-2xl font-bold">+10</h3>
            <p className="text-gray-400">Projets réalisés</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition">
            <h3 className="text-2xl font-bold">SaaS</h3>
            <p className="text-gray-400">Applications en production</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl hover:scale-105 transition">
            <h3 className="text-2xl font-bold">APIs</h3>
            <p className="text-gray-400">Multiples intégrations</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Projets principaux</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-2xl overflow-hidden hover:scale-105 transition">
              <Image src={p.img} alt={p.title} width={600} height={500} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="text-gray-400 mt-2" dangerouslySetInnerHTML={{ __html: p.desc }} />
                <p className="text-sm text-gray-500 mt-2">{p.tech}</p>


                <div className="flex gap-4 mt-4">
                   { p.demo && (
                    <a href={p.demo} className="bg-blue-600 hover:bg-blue-700 p-2 rounded-lg transition w-25 text-center">
                      Demo
                    </a>
                   )}

                  { p.github && (
                    <a href={p.github} className="bg-green-600 hover:bg-green-700 p-2 rounded-lg transition w-25 text-center">
                      Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-6 py-16 bg-gray-800">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Compétences</h2>
          <div className="grid md:grid-cols-3 gap-6 text-gray-300">
            <div>
              <h3 className="font-semibold text-white">Frontend</h3>
              <p>Next.js, Vue.js, JavaScript, Tailwind</p>
            </div>
            <div>
              <h3 className="font-semibold text-white">Backend</h3>
              <p>Laravel, PHP, Symfony, Express.js</p>
            </div>
            <div>
              <h3 className="font-semibold text-white">APIs</h3>
              <p>Stripe, PayPal, Gmail API, Yousign, Ringover, FlutterWave</p>
            </div>

             <div>
              <h3 className="font-semibold text-white">SGBD</h3>
              <p>Mysql , Postgresql , MongoDB</p>
            </div>

            <div>
              <h3 className="font-semibold text-white">Outils de test</h3>
              <p>Playwright, Cypress , Postman , Newman</p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <p className="text-gray-400">📧 ramaelbikoumou@gmail.com</p>
        <p className="text-gray-400">📞 +242 06 480 87 57</p>
        <a href="https://www.linkedin.com/in/ramael-bikoumou-d%C3%A9veloppeur-back-end-senior/"  target="_blank" className="inline-block mt-4 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-2xl transition">
          Me contacter
        </a>
      </section>
    </main>
  );
}
