"use client";

import React from "react";
import Container from "../ui/layout/Container";
import NavLink from "next/link";
import { Link } from "react-scroll";
import { BaseLayout } from "../ui/layout/BaseLayout";

export default function Privacy() {
  return (
    <BaseLayout>
      <section>
        <div className="pt-16 pb-32">
          <Container>
            <div>
              <div className="flex flex-col items-center pb-10">
                <h4 className="heading-4">
                  Politique de confidentialité
                  {/* Privacy Policy */}
                </h4>
              </div>
              <div className="flex justify-between">
                <div className="w-[30%] left sm:hidden">
                  <div className="flex flex-col items-stretch px-[8%] overflow-scroll sticky top-[48px]">
                    <Link
                      activeClass="legal_active"
                      to="section-1"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Informations générales
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-2"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité pour les cookies
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-3"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité pour le cryptage SSL/TLS
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-4"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité pour le formulaire de contact
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-5"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité pour les données de la
                      newsletter
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-6"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Utilisation de Google Maps
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-7"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Google AdWords
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-8"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Utilisation de Google Remarketing
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-9"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité pour Google Analytics
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-10"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité pour les annonces Google
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-11"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité pour Facebook
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-12"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité pour Twitter
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-13"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité pour Instagram
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-14"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité de LinkedIn
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-15"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Politique de confidentialité pour YouTube
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-16"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Services de courtage
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-17"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Changements
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-18"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      Questions au délégué à la protection des données
                    </Link>
                  </div>
                </div>
                <div className="right w-[70%] rounded-2xl bg-slate-50 border border-borderDark sm:w-full xs:border-none">
                  <div className="p-12 xs:p-8">
                    <span className="pb-6 leading-[1.4]">
                      Le responsable au sens des lois sur la protection des
                      données, en particulier le règlement général de l&apos;UE
                      sur la protection des données (RGPD), est :
                      <br />
                      <br />
                      Courriel :{" "}
                      <NavLink
                        className="text-brand"
                        href="mailto:info@helvetfinance.ch‍"
                      >
                        info@helvetfinance.ch‍
                      </NavLink>
                      <br />
                      Site web : https :{" "}
                      <NavLink
                        href="https://www.helvetfinance.ch"
                        legacyBehavior
                      >
                        <a target="_blank" className="text-brand">
                          www.helvetfinance.ch
                        </a>
                      </NavLink>
                    </span>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-1"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Informations générales
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Sur la base de l&apos;article 13 de la Constitution
                          fédérale suisse et de la réglementation de la
                          Confédération suisse en matière de protection des
                          données (loi sur la protection des données, LPD),
                          toute personne a droit à la protection de sa vie
                          privée ainsi qu&apos;à la protection contre
                          l&apos;utilisation abusive de ses données
                          personnelles. Les exploitants de ces pages prennent
                          très au sérieux la protection de vos données
                          personnelles. Nous traitons vos données personnelles
                          de manière confidentielle et conformément aux
                          dispositions légales en matière de protection des
                          données ainsi qu&apos;à la présente déclaration de
                          protection des données.
                        </p>
                        <br />
                        <p>
                          Il s&apos;agit d&apos;une déclaration de protection
                          des données.
                        </p>
                        <br />
                        <p>
                          En collaboration avec nos hébergeurs, nous nous
                          efforçons de protéger au mieux les bases de données
                          contre tout accès non autorisé, toute perte, tout
                          usage abusif ou toute falsification.
                        </p>
                        <br />
                        <p>
                          Nous tenons à souligner que la transmission de données
                          sur Internet (par exemple la communication par e-mail)
                          peut présenter des lacunes en matière de sécurité. Une
                          protection complète des données contre l&apos;accès
                          par des tiers n&apos;est pas possible.
                        </p>
                        <br />
                        <p>
                          En utilisant ce site web, vous consentez à la
                          collecte, au traitement et à l&apos;utilisation des
                          données conformément à la description suivante. Ce
                          site web peut généralement être visité sans
                          enregistrement. Dans ce cadre, des données telles que
                          les pages appelées ou le nom du fichier appelé, la
                          date et l&apos;heure sont enregistrées sur le serveur
                          à des fins statistiques sans que ces données soient
                          directement liées à votre personne. Les données
                          personnelles, en particulier le nom, l&apos;adresse ou
                          l&apos;adresse électronique, sont collectées dans la
                          mesure du possible sur une base volontaire. Sans votre
                          consentement, les données ne seront pas transmises à
                          des tiers.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-2"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité pour les cookies
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Ce site web utilise des cookies. Il s&apos;agit de
                          petits fichiers texte qui permettent de stocker des
                          informations spécifiques liées à l&apos;utilisateur
                          sur le dispositif terminal de ce dernier pendant
                          qu&apos;il utilise le site web. Les cookies permettent
                          notamment de déterminer la fréquence
                          d&apos;utilisation et le nombre d&apos;utilisateurs
                          des pages, d&apos;analyser les schémas comportementaux
                          d&apos;utilisation des pages, mais aussi de rendre
                          notre offre plus conviviale. Les cookies restent
                          stockés au-delà de la fin d&apos;une session de
                          navigation et peuvent être récupérés lorsque vous
                          visitez à nouveau le site. Si vous ne souhaitez pas
                          que cela se produise, vous devez paramétrer votre
                          navigateur Internet de manière à ce qu&apos;il refuse
                          les cookies.
                        </p>
                        <br />
                        <p>
                          Une objection générale à l&apos;utilisation de cookies
                          à des fins de marketing en ligne peut être déclarée
                          pour un grand nombre de services, notamment en cas de
                          tracking, via le site américano-américain{" "}
                          <span className="text-brand">
                            <NavLink
                              href="https://www.cookiebot.com/"
                              legacyBehavior
                            >
                              <a target="_blank">https://www.cookiebot.com/</a>
                            </NavLink>
                          </span>{" "}
                          ou le site européen
                          <span className="text-brand">
                            {" "}
                            <NavLink
                              href="https://www.cookiebot.com/"
                              legacyBehavior
                            >
                              <a target="_blank">https://www.cookiebot.com/</a>
                            </NavLink>
                          </span>
                          . En outre, le stockage des cookies peut être réalisé
                          en les désactivant dans les paramètres du navigateur.
                          Veuillez noter que dans ce cas, toutes les fonctions
                          de cette offre en ligne ne peuvent pas être utilisées.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-3"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité pour le cryptage SSL/TLS
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Ce site web utilise le cryptage SSL/TLS pour des
                          raisons de sécurité et pour protéger la transmission
                          de contenus confidentiels, tels que les demandes de
                          renseignements que vous nous envoyez en tant
                          qu&apos;exploitant du site. Vous reconnaissez une
                          connexion cryptée au fait que la ligne d&apos;adresse
                          du navigateur passe de
                          <span className="text-brand"> http:// </span> à
                          <span className="text-brand"> https:// </span>
                          et au symbole du cadenas dans la ligne de votre
                          navigateur.
                        </p>
                        <br />
                        <p>Il s&apos;agit d&apos;une connexion cryptée.</p>
                        <br />
                        <p>
                          Si le cryptage SSL ou TLS est activé, les données que
                          vous nous transmettez ne peuvent pas être lues par des
                          tiers.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-4"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité pour le formulaire de
                        contact
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Si vous nous envoyez des demandes via le formulaire de
                          contact, vos données issues du formulaire de demande,
                          y compris les coordonnées que vous y indiquez, seront
                          stockées par nos soins afin de traiter la demande et
                          en cas de questions de suivi. Nous ne transmettons pas
                          ces données sans votre consentement.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-5"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité pour les données de la
                        newsletter
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Si vous souhaitez recevoir la newsletter proposée sur
                          ce site web, nous avons besoin d&apos;une adresse
                          e-mail de votre part ainsi que d&apos;informations
                          nous permettant de vérifier que vous êtes le
                          propriétaire de l&apos;adresse e-mail spécifiée et que
                          vous acceptez de recevoir la newsletter. Aucune autre
                          donnée ne sera collectée. Nous utilisons ces données
                          exclusivement pour l&apos;envoi des informations
                          demandées et ne les transmettons pas à des tiers.
                        </p>
                        <br />
                        <p>
                          Vous pouvez à tout moment révoquer votre consentement
                          à l&apos;enregistrement des données, de l&apos;adresse
                          e-mail et de son utilisation pour l&apos;envoi de la
                          newsletter, par exemple via le &quot;lien de
                          désinscription&quot; dans la newsletter.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-6"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Utilisation de Google Maps
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Ce site internet utilise l&apos;offre de Google Maps.
                          Cela nous permet de vous montrer des cartes
                          interactives directement sur le site web et vous
                          permet d&apos;utiliser confortablement la fonction
                          carte. En visitant le site web, Google reçoit
                          l&apos;information que vous avez accédé à la sous-page
                          correspondante de notre site web. Cela se produit
                          indépendamment du fait que Google fournisse un compte
                          d&apos;utilisateur par lequel vous êtes connecté ou
                          qu&apos;il n&apos;y ait pas de compte
                          d&apos;utilisateur. Si vous êtes connecté à Google,
                          vos données seront directement affectées à votre
                          compte. Si vous ne souhaitez pas être associé à votre
                          profil Google, vous devez vous déconnecter avant
                          d&apos;activer le bouton. Google enregistre vos
                          données sous forme de profils d&apos;utilisation et
                          les utilise à des fins de publicité, d&apos;étude de
                          marché et/ou de conception de son site Internet en
                          fonction de la demande. Une telle évaluation est
                          notamment effectuée (même pour les utilisateurs qui ne
                          sont pas connectés) pour fournir une publicité axée
                          sur les besoins et pour informer les autres
                          utilisateurs du réseau social de vos activités sur
                          notre site web. Vous avez le droit de vous opposer à
                          la création de ces profils d&apos;utilisateur. Pour
                          exercer ce droit, vous devez contacter Google. Vous
                          trouverez de plus amples informations sur la finalité
                          et l&apos;étendue de la collecte des données et de
                          leur traitement par Google, ainsi que sur vos droits
                          en la matière et les possibilités de paramétrage pour
                          protéger votre vie privée, à l&apos;adresse suivante :
                          <span className="text-brand">
                            <a
                              target="_blank"
                              href="https://www.google.de/intl/de/policies/privacy"
                            >
                              {" "}
                              www.google.de/intl/de/policies/privacy.
                            </a>
                          </span>
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-7"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Google AdWords
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Ce site web utilise le suivi des conversions de
                          Google. Si vous avez atteint notre site web via une
                          annonce placée par Google, Google Adwords place un
                          cookie sur votre ordinateur. Le cookie de suivi des
                          conversions est placé lorsqu&apos;un utilisateur
                          clique sur une annonce placée par Google. Ces cookies
                          perdent leur validité après 30 jours et ne sont pas
                          utilisés pour l&apos;identification personnelle. Si
                          l&apos;utilisateur visite certaines pages de notre
                          site web et que le cookie n&apos;a pas encore expiré,
                          nous et Google pouvons reconnaître que
                          l&apos;utilisateur a cliqué sur l&apos;annonce et a
                          été redirigé vers cette page. Chaque client de Google
                          AdWords reçoit un cookie différent. Les cookies ne
                          peuvent donc pas être suivis sur l&apos;ensemble des
                          sites Web des clients AdWords. Les informations
                          recueillies à l&apos;aide du cookie de conversion sont
                          utilisées pour créer des statistiques de conversion
                          pour les clients AdWords qui ont opté pour le suivi
                          des conversions. Les clients prennent connaissance du
                          nombre total d&apos;utilisateurs qui ont cliqué sur
                          leur annonce et ont été redirigés vers une page
                          comportant une balise de suivi des conversions.
                          Cependant, ils ne reçoivent pas d&apos;informations
                          permettant d&apos;identifier personnellement les
                          utilisateurs.
                        </p>
                        <br />
                        <p>
                          Si vous ne souhaitez pas participer au suivi, vous
                          pouvez refuser le paramétrage d&apos;un cookie
                          nécessaire à cet effet - par exemple, au moyen
                          d&apos;un paramètre du navigateur qui désactive
                          généralement le paramétrage automatique des cookies ou
                          en paramétrant votre navigateur de manière à bloquer
                          les cookies du domaine &quot;
                          <span className="text-brand">
                            <NavLink href="" legacyBehavior>
                              <a target="_blank">googleleadservices.com</a>
                            </NavLink>
                          </span>
                          &quot;.
                        </p>
                        <br />
                        <p>
                          Veuillez noter que vous ne devez pas supprimer les
                          cookies d&apos;opt-out tant que vous ne souhaitez pas
                          que des données de mesure soient enregistrées. Si vous
                          avez supprimé tous vos cookies dans le navigateur,
                          vous devez à nouveau définir le cookie d&apos;opt-out
                          correspondant.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-8"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Utilisation de Google Remarketing
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Ce site web utilise la fonction de remarketing de
                          Google Inc. Cette fonction est utilisée pour présenter
                          aux visiteurs du site Web dans le cadre du réseau
                          publicitaire de Google des annonces basées sur les
                          intérêts. Un &quot;cookie&quot; est enregistré dans le
                          navigateur du visiteur du site Web, ce qui permet de
                          reconnaître le visiteur lorsqu&apos;il visite des
                          sites Web appartenant au réseau publicitaire de
                          Google. Sur ces sites, le visiteur peut se voir
                          présenter des publicités en rapport avec des contenus
                          auxquels il a précédemment accédé sur des sites web
                          utilisant la fonction de remarketing de Google.
                        </p>
                        <br />
                        <p>
                          Selon ses propres informations, Google ne collecte
                          aucune donnée à caractère personnel au cours de cette
                          procédure. Si vous ne souhaitez néanmoins pas utiliser
                          la fonction de remarketing de Google, vous pouvez en
                          principe la désactiver en effectuant les réglages
                          appropriés sur
                          <span className="text-brand">
                            <NavLink
                              href="http://www.google.com/settings/ads"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                http://www.google.com/settings/ads{" "}
                              </a>
                            </NavLink>
                          </span>
                          . Vous pouvez également désactiver l&apos;utilisation
                          de cookies pour la publicité basée sur les intérêts
                          via l&apos;initiative du réseau publicitaire en
                          suivant les instructions à l&apos;adresse
                          <span className="text-brand">
                            <NavLink
                              href=" http://www.networkadvertising.org/managing/opt_out.asp"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                http://www.networkadvertising.org/managing/opt_out.asp{" "}
                              </a>
                            </NavLink>
                          </span>
                          .
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-9"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité pour Google Analytics
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Ce site internet utilise Google Analytics, un service
                          d&apos;analyse de site internet fourni par Google
                          Ireland Limited. Si le responsable du traitement des
                          données de ce site Internet se trouve en dehors de
                          l&apos;Espace économique européen ou de la Suisse, le
                          traitement des données de Google Analytics est
                          effectué par Google LLC. Google LLC et Google Ireland
                          Limited sont ci-après dénommées &quot;Google&quot;.
                        </p>
                        <br />
                        <p>
                          Les statistiques obtenues nous permettent
                          d&apos;évaluer la performance de notre site web.
                        </p>
                        <br />
                        <p>
                          Les statistiques obtenues nous permettent
                          d&apos;améliorer notre offre et de la rendre plus
                          intéressante pour vous en tant qu&apos;utilisateur. Ce
                          site Internet utilise également Google Analytics pour
                          une analyse inter-appareils des flux de visiteurs, qui
                          s&apos;effectue via un identifiant utilisateur. Si
                          vous disposez d&apos;un compte utilisateur Google,
                          vous pouvez désactiver l&apos;analyse inter-appareils
                          de votre utilisation dans les paramètres qui s&apos;y
                          trouvent sous &quot;Mes données&quot;, &quot;Données
                          personnelles&quot;.
                        </p>
                        <br />
                        <p>
                          La base juridique pour l&apos;utilisation de Google
                          Analytics est l&apos;art. 6 para. 1 p. 1 lit. f
                          DS-GVO. L&apos;adresse IP transmise par votre
                          navigateur dans le cadre de Google Analytics ne sera
                          pas fusionnée avec d&apos;autres données de Google.
                          Nous attirons votre attention sur le fait que sur ce
                          site Internet, Google Analytics a été complété par le
                          code &quot;_anonymizeIp() ;&quot; afin de garantir une
                          collecte anonyme des adresses IP. Cela signifie que
                          les adresses IP sont traitées sous forme abrégée,
                          excluant ainsi la possibilité de références
                          personnelles. Si les données collectées à votre sujet
                          sont liées à une personne, celle-ci est donc
                          immédiatement exclue et les données à caractère
                          personnel sont immédiatement supprimées.
                        </p>
                        <br />
                        <p>
                          Ce n&apos;est que dans des cas exceptionnels que
                          l&apos;adresse IP complète sera transmise à un serveur
                          de Google aux États-Unis et y sera raccourcie. Au nom
                          de l&apos;exploitant de ce site Web, Google utilisera
                          ces informations pour évaluer votre utilisation du
                          site Web, compiler des rapports sur l&apos;activité du
                          site Web et fournir d&apos;autres services liés à
                          l&apos;activité du site Web et à l&apos;utilisation
                          d&apos;Internet à l&apos;exploitant du site Web. Pour
                          les cas exceptionnels de transfert de données
                          personnelles vers les États-Unis, Google s&apos;est
                          soumis au bouclier de protection de la vie privée
                          UE-États-Unis,
                          <span className="text-brand">
                            <NavLink
                              href="https://www.privacyshield.gov/EU-US-Framework."
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                https://www.privacyshield.gov/EU-US-Framework.{" "}
                              </a>
                            </NavLink>
                          </span>
                        </p>
                        <br />
                        <p>
                          Google Analytics utilise des cookies. Les informations
                          générées par les cookies concernant votre utilisation
                          du présent site web sont transmises à un serveur de
                          Google aux États-Unis et y sont stockées. Vous pouvez
                          refuser l&apos;utilisation de cookies en sélectionnant
                          les paramètres appropriés de votre navigateur, mais
                          veuillez noter que si vous faites cela, vous ne
                          pourrez peut-être pas utiliser toutes les
                          fonctionnalités de ce site web. Vous pouvez également
                          empêcher la collecte des données générées par les
                          cookies et liées à votre utilisation du site web (y
                          compris votre adresse IP) auprès de Google et le
                          traitement de ces données par Google en téléchargeant
                          et en installant le plugin de navigateur disponible
                          sous le lien suivant : Désactiver Google Analytics.
                        </p>
                        <br />
                        <p>
                          En outre, vous pouvez également empêcher
                          l&apos;utilisation de Google Analytics en cliquant sur
                          ce lien : Désactiver Google Analytics. Cela permettra
                          d&apos;enregistrer un cookie dit d&apos;opt-out sur
                          votre support de données, qui empêche le traitement
                          des données personnelles par Google Analytics.
                          Veuillez noter que si vous supprimez tous les cookies
                          sur votre appareil terminal, ces cookies
                          d&apos;opt-out seront également supprimés,
                          c&apos;est-à-dire que vous devrez à nouveau configurer
                          les cookies d&apos;opt-out si vous souhaitez continuer
                          à empêcher cette forme de collecte de données. Les
                          cookies d&apos;opt-out sont définis par navigateur et
                          par ordinateur/dispositif terminal et doivent donc
                          être activés séparément pour chaque navigateur,
                          ordinateur ou autre dispositif terminal.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-10"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité pour les annonces Google
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Ce site web utilise l&apos;outil de marketing en ligne
                          Google Ads by Google (&quot;Google Ads&quot;). Google
                          Ads utilise des cookies pour diffuser des annonces
                          pertinentes pour les utilisateurs, pour améliorer les
                          rapports de performance des campagnes ou pour empêcher
                          un utilisateur de voir les mêmes annonces plusieurs
                          fois. Google utilise un ID de cookie pour savoir
                          quelles annonces sont diffusées dans quel navigateur
                          et pour empêcher qu&apos;elles ne soient diffusées
                          plusieurs fois. En outre, Google Ads peut utiliser les
                          ID des cookies pour enregistrer les conversions liées
                          aux demandes d&apos;annonces. C&apos;est le cas, par
                          exemple, lorsqu&apos;un utilisateur voit une annonce
                          Google Ads et visite ensuite le site Web de
                          l&apos;annonceur avec le même navigateur et effectue
                          un achat. Selon Google, les cookies de Google Ads ne
                          contiennent pas d&apos;informations personnelles.
                        </p>
                        <br />
                        <p>
                          Du fait des outils marketing utilisés, votre
                          navigateur établit automatiquement une connexion
                          directe avec le serveur de Google. Grâce à
                          l&apos;intégration de Google Ads, Google reçoit
                          l&apos;information selon laquelle vous avez appelé la
                          partie correspondante de notre site web ou cliqué sur
                          une annonce de notre part. Si vous êtes inscrit à un
                          service Google, Google peut attribuer la visite à
                          votre compte. Même si vous n&apos;êtes pas enregistré
                          auprès de Google ou si vous ne vous êtes pas connecté,
                          il est possible que Google apprenne votre adresse IP
                          et la stocke.
                        </p>
                        <br />
                        <p>
                          Vous pouvez empêcher la participation à ce processus
                          de suivi de plusieurs manières :
                        </p>
                        <br />
                        <p>
                          par un paramétrage approprié de votre logiciel de
                          navigation, notamment la suppression des cookies tiers
                          conduit au fait que vous ne recevez pas de publicités
                          de la part de tiers;
                        </p>
                        <br />
                        <p>
                          par la désactivation des cookies de suivi de
                          conversion en paramétrant votre navigateur pour
                          bloquer les cookies du domaine
                          www.googleadservices.com,
                          <span className="text-brand">
                            <NavLink
                              href="https://adssettings.google.com"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                https://adssettings.google.com
                              </a>
                            </NavLink>
                          </span>
                          , paramètre qui sera supprimé lorsque vous supprimerez
                          vos cookies;
                        </p>
                        <br />
                        <p>
                          en désactivant les publicités basées sur les centres
                          d&apos;intérêt des prestataires qui font partie de la
                          campagne d&apos;autorégulation &quot;About Ads&quot;
                          via le lien
                          <span className="text-brand">
                            <NavLink
                              href="https://www.aboutads.info/choices"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                https://www.aboutads.info/choices
                              </a>
                            </NavLink>
                          </span>
                          , ce paramètre étant supprimé lorsque vous supprimez
                          vos cookies ;
                        </p>
                        <br />
                        <p>
                          en le désactivant de manière permanente dans vos
                          navigateurs Firefox, Internet Explorer ou Google
                          Chrome sous le lien
                          <span className="text-brand">
                            <NavLink
                              href="https://www.google.com/settings/ads/plugin"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                https://www.google.com/settings/ads/plugin
                              </a>
                            </NavLink>
                          </span>
                          . Nous attirons votre attention sur le fait que, dans
                          ce cas, il se peut que vous ne puissiez pas utiliser
                          pleinement toutes les fonctions de cette offre.
                        </p>
                        <br />
                        <p>
                          La base juridique du traitement de vos données est une
                          mise en balance des intérêts, selon laquelle le
                          traitement de vos données personnelles décrit
                          ci-dessus ne s&apos;oppose pas à des intérêts
                          prépondérants de votre part (art. 6 (1) phrase 1 lit.
                          f DSGVO). Vous trouverez de plus amples informations
                          sur Google Ads de Google à l&apos;adresse
                          <span className="text-brand">
                            <NavLink href="" legacyBehavior>
                              <a target="_blank">
                                {" "}
                                https://ads.google.com/intl/de_DE/home/
                              </a>
                            </NavLink>
                          </span>
                          , ainsi que sur la protection des données chez Google
                          en général :{" "}
                          <span className="text-brand">
                            <NavLink
                              href="https://www.google.de/intl/de/policies/privacy"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                https://www.google.de/intl/de/policies/privacy
                              </a>
                            </NavLink>
                          </span>
                          . Vous pouvez également consulter le site Internet de
                          la Network Advertising Initiative (NAI) à
                          l&apos;adresse
                          <span className="text-brand">
                            <NavLink
                              href="https://www.networkadvertising.org"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                https://www.networkadvertising.org{" "}
                              </a>
                            </NavLink>
                          </span>
                          .
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-11"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité pour Facebook
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Ce site web utilise des fonctions de Facebook Inc,
                          1601 S. California Ave, Palo Alto, CA 94304, USA .
                          Lorsque vous appelez nos pages avec des plug-ins
                          Facebook, une connexion est établie entre votre
                          navigateur et les serveurs de Facebook. Ce faisant,
                          des données sont déjà transmises à Facebook. Si vous
                          avez un compte Facebook, ces données peuvent être
                          liées à celui-ci. Si vous ne souhaitez pas que ces
                          données soient associées à votre compte Facebook,
                          veuillez vous déconnecter de Facebook avant de visiter
                          notre site. Les interactions, en particulier
                          l&apos;utilisation d&apos;une fonction de commentaire
                          ou le clic sur un bouton &quot;J&apos;aime&quot; ou
                          &quot;Partager&quot;, sont également transmises à
                          Facebook. Vous pouvez en savoir plus à l&apos;adresse
                          <span className="text-brand">
                            <NavLink
                              href="https://de-de.facebook.com/about/privacy"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                https://de-de.facebook.com/about/privacy
                              </a>
                            </NavLink>
                          </span>
                          .
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-12"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité pour Twitter
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Ce site web utilise des fonctions de Twitter, Inc,
                          1355 Market St, Suite 900, San Francisco, CA 94103,
                          USA. Lorsque vous appelez nos pages avec des plug-ins
                          Twitter, une connexion est établie entre votre
                          navigateur et les serveurs de Twitter. Au cours de ce
                          processus, des données sont déjà transmises à Twitter.
                          Si vous avez un compte Twitter, ces données peuvent y
                          être associées. Si vous ne souhaitez pas que ces
                          données soient associées à votre compte Twitter,
                          veuillez vous déconnecter de Twitter avant de visiter
                          notre site. Les interactions, en particulier le fait
                          de cliquer sur un bouton &quot;re-tweet&quot;, sont
                          également transmises à Twitter. Vous pouvez en savoir
                          plus à l&apos;adresse
                          <span className="text-brand">
                            <NavLink
                              href=" https://twitter.com/privacy"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                https://twitter.com/privacy
                              </a>
                            </NavLink>
                          </span>
                          .
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-13"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité pour Instagram
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Des fonctions du service Instagram sont intégrées sur
                          notre site internet. Ces fonctions sont proposées par
                          Instagram Inc, 1601 Willow Road, Menlo Park, CA,
                          94025, États-Unis. Si vous êtes connecté à votre
                          compte Instagram, vous pouvez lier le contenu de nos
                          pages à votre profil Instagram en cliquant sur le
                          bouton Instagram. Cela permet à Instagram
                          d&apos;associer la visite de nos pages à votre compte
                          utilisateur. Nous tenons à souligner que nous, en tant
                          que fournisseur des pages, n&apos;avons aucune
                          connaissance du contenu des données transmises ou de
                          leur utilisation par Instagram.
                        </p>
                        <br />
                        <p>
                          Pour plus d&apos;informations, veuillez consulter la
                          politique de confidentialité d&apos;Instagram :
                          <span className="text-brand">
                            <NavLink
                              href=" http://instagram.com/about/legal/privacy/"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                http://instagram.com/about/legal/privacy/
                              </a>
                            </NavLink>
                          </span>
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-14"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité de LinkedIn
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Ce site web utilise des fonctions du réseau LinkedIn.
                          Le fournisseur est LinkedIn Corporation, 2029 Stierlin
                          Court, Mountain View, CA 94043, États-Unis. Chaque
                          fois qu&apos;une de nos pages contenant des fonctions
                          de LinkedIn est appelée, une connexion aux serveurs de
                          LinkedIn est établie. LinkedIn est informé que vous
                          avez visité nos pages Web grâce à votre adresse IP. Si
                          vous cliquez sur le &quot;bouton de
                          recommandation&quot; de LinkedIn et que vous êtes
                          connecté à votre compte sur LinkedIn, il est possible
                          pour LinkedIn d&apos;attribuer votre visite sur notre
                          site web à vous et à votre compte utilisateur. Nous
                          attirons l&apos;attention sur le fait qu&apos;en tant
                          que fournisseur des pages, nous n&apos;avons aucune
                          connaissance du contenu des données transmises et de
                          leur utilisation par LinkedIn.
                        </p>
                        <br />
                        <p>
                          Pour plus d&apos;informations, veuillez consulter la
                          politique de confidentialité de LinkedIn à
                          l&apos;adresse suivante :
                          <span className="text-brand">
                            <NavLink
                              href="https://www.linkedin.com/legal/privacy-policy"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                https://www.linkedin.com/legal/privacy-policy
                              </a>
                            </NavLink>
                          </span>
                          .
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-15"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Politique de confidentialité pour YouTube
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Des fonctions du service &quot;YouTube&quot; sont
                          intégrées sur ce site web. &quot;YouTube&quot; est la
                          propriété de Google Ireland Limited, une société de
                          droit irlandais dont le siège social est situé à
                          Gordon House, Barrow Street, Dublin 4, Irlande, qui
                          exploite les services dans l&apo;Espace économique
                          européen et en Suisse.
                        </p>
                        <br />
                        <p>
                          Votre accord juridique avec &quot;YouTube&quot;
                          consiste en des conditions générales
                          d&apo;utilisation.
                        </p>
                        <br />
                        <p>
                          Votre accord juridique avec &quot;YouTube&quot;
                          consiste en des conditions générales qui se trouvent
                          sur le lien suivant :
                          <span className="text-brand">
                            <NavLink
                              href="https://www.youtube.com/static?gl=de&template=terms&hl=de"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                https://www.youtube.com/static?gl=de&template=terms&hl=de
                              </a>
                            </NavLink>
                          </span>
                          . Ces conditions constituent un accord juridiquement
                          contraignant entre vous et YouTube concernant votre
                          utilisation des services. Les règles de
                          confidentialité de Google expliquent comment YouTube
                          traite et protège vos informations personnelles
                          lorsque vous utilisez le service.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-16"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Services de courtage
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Nous traitons les données de nos clients, clients et
                          parties intéressées (uniformément dénommés
                          &quot;clients&quot;) conformément aux dispositions de
                          protection des données de la loi fédérale (loi sur la
                          protection des données, DSG) et de l&apos;EU-DSGVO
                          conformément à l&apos;art. 6 para. 1 lit. b. DSGVO,
                          afin de leur fournir nos services contractuels ou
                          précontractuels. Les données traitées dans ce
                          contexte, le type, la portée et la finalité ainsi que
                          la nécessité de leur traitement sont déterminés par la
                          commande sous-jacente. Il s&apos;agit en principe des
                          données d&apos;inventaire et des données de base des
                          clients (nom, adresse, etc.), ainsi que des données de
                          contact (adresse e-mail, téléphone, etc.), des données
                          contractuelles (contenu de la commande, frais,
                          conditions, détails des sociétés/assureurs/services de
                          courtage) et des données de paiement (commissions,
                          historique des paiements, etc.). Nous pouvons
                          également traiter des informations sur les
                          caractéristiques et la situation des personnes ou des
                          biens leur appartenant si cela fait partie de
                          l&apos;objet de notre commande. Il peut s&apos;agir,
                          par exemple, d&apos;informations sur la situation
                          personnelle, les biens mobiliers ou immobiliers.
                        </p>
                        <br />
                        <p>
                          Dans le cadre de notre commande, il peut également
                          être nécessaire pour nous de traiter des catégories
                          particulières de données conformément à l&apos;art. 9
                          Para. 1 DSGVO, en l&apos;occurrence notamment des
                          informations sur la santé d&apos;une personne. À cette
                          fin, nous obtenons le consentement exprès du client,
                          si nécessaire, conformément à l&apos;art. 6 Para. 1
                          lit a., l&apos;art. 7, Art. 9 Para. 2 lit a DSGVO.
                        </p>
                        <br />
                        <p>
                          Dans la mesure où cela est nécessaire pour
                          l&apos;exécution du contrat ou exigé par la loi, nous
                          divulguons ou transmettons les données des clients
                          dans le cadre des demandes de couverture, de la
                          conclusion et du traitement des contrats, des données
                          aux fournisseurs des services/objets courtés, aux
                          assureurs, aux réassureurs, aux pools de courtiers,
                          aux prestataires de services techniques, aux autres
                          prestataires de services, tels que les associations
                          coopérantes, ainsi qu&apos;aux prestataires de
                          services financiers, aux établissements de crédit et
                          aux sociétés d&apos;investissement, ainsi qu&apos;aux
                          organismes d&apos;assurance sociale, aux autorités
                          fiscales, aux conseillers juridiques, aux auditeurs,
                          aux médiateurs d&apos;assurance et à l&apos;Autorité
                          fédérale de surveillance des marchés financiers. Par
                          exemple, les associations coopérantes, ainsi que les
                          prestataires de services financiers, les
                          établissements de crédit et les sociétés
                          d&apos;investissement, ainsi que les organismes
                          d&apos;assurance sociale, les autorités fiscales, les
                          conseillers fiscaux, les conseillers juridiques, les
                          auditeurs, les médiateurs d&apos;assurance et
                          l&apos;Autorité fédérale de surveillance des marchés
                          financiers (FINMA) ou l&apos;Autorité fédérale de
                          surveillance financière (BaFin). Nous pouvons
                          également faire appel à des sous-traitants, tels que
                          des sous-courtiers. Nous obtenons le consentement des
                          clients si cela est requis pour la divulgation/le
                          transfert du consentement des clients (ce qui peut
                          être le cas, par exemple, dans le cas de catégories
                          spéciales de données conformément à l&apos;art. 9
                          DSGVO).
                        </p>
                        <br />
                        <p>
                          La suppression des données a lieu après
                          l&apos;expiration de la garantie légale et des
                          obligations comparables, la nécessité de la
                          conservation des données étant examinée à intervalles
                          irréguliers. Pour le reste, les obligations légales de
                          conservation s&apos;appliquent. Dans le cas des
                          obligations légales d&apos;archivage, la suppression a
                          lieu après leur expiration.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-17"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Changements
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Nous pouvons modifier cette politique de
                          confidentialité à tout moment sans préavis. La version
                          actuelle publiée sur notre site web s&apos;appliquera.
                          Dans la mesure où la déclaration de protection des
                          données fait partie d&apos;un accord avec vous, nous
                          vous informerons de la modification par e-mail ou par
                          tout autre moyen approprié en cas de mise à jour.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-18"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        Questions au délégué à la protection des données
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Si vous avez des questions sur la protection des
                          données, veuillez nous écrire par e-mail ou contacter
                          directement la personne responsable de la protection
                          des données au sein de notre organisation, dont le nom
                          figure au début de la déclaration de protection des
                          données.
                        </p>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>
    </BaseLayout>
  );
}
