"use client";

import React from "react";
import Container from "../ui/layout/Container";
import NavLink from "next/link";
import { Link } from "react-scroll";
import { BaseLayout } from "../ui/layout/BaseLayout";

export default function Terms() {
  return (
    <BaseLayout>
      <section>
        <div className="pt-16 pb-32">
          <Container>
            <div>
              <div className="flex flex-col items-center pb-10">
                <h4 className="heading-4 text-center xs:text-[2rem]">
                  {/* Terms of services */}
                  Conditions générales
                  <br />
                  <span className="text-brand">
                    <NavLink href="https://www.helvetfinance.ch" legacyBehavior>
                      <a target="_blank">www.helvetfinance.ch</a>
                    </NavLink>
                  </span>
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
                      1. Champ d&apos;application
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
                      2. Responsables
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
                      3. Finalité de traitement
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
                      4. Transmission des données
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
                      4.1. Etablissements financiers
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
                      4.2 Collaboration avec des intermédiaires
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
                      4.3. Collaboration avec des prestataires de services
                      (externalisation)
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
                      5. Autorisation de demander des informations sur les
                      crédits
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
                      6. Données relatives au partenaire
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
                      7. Durée de conservation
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
                      8. Mes droits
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
                      9. Exclusion de responsabilité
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
                      10. Absence de garantie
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
                      11. Informations juridiques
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
                      12. Modification des présentes conditions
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
                      13. Langue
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
                      14. For judiciaire et droit applicable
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
                      15. Surendettement
                    </Link>

                    <Link
                      activeClass="legal_active"
                      to="section-19"
                      spy={true}
                      smooth={true}
                      offset={0}
                      duration={500}
                      className="privacy_link py-3 opacity-[0.88] border-b border-[rgba(255,255,255,0.08)] cursor-pointer"
                    >
                      16. Confirmation
                    </Link>
                  </div>
                </div>
                <div className="right w-[70%] rounded-2xl bg-slate-50 border border-borderDark sm:w-full xs:border-none">
                  <div className="p-12 xs:p-8">
                    <span className="pb-6 leading-[1.4]">
                      (Mis à jour le 23 novembre 2023)
                      <br />
                      <br />
                      En accédant au site{" "}
                      <span className="text-brand">
                        <NavLink
                          href="/"
                          target="_blank"
                          className="text-brand"
                        >
                          www.helvetfinance.ch
                        </NavLink>
                      </span>{" "}
                      , je déclare avoir compris et accepté les conditions
                      générales suivantes, en particulier en ce qui concerne le
                      traitement de mes données à caractère personnel,
                      conformément à ce que prévoit le règlement (UE) 2016/679
                      du Parlement européen et du Conseil du 27 avril 2016
                      relatif à la protection des personnes physiques à
                      l&apos;égard du traitement des données à caractère
                      personnel et à la libre circulation de ces données.
                    </span>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-1"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        1. Champ d&apos;application
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Les présentes conditions générales d&apos;utilisation
                          s&apos;appliquent à la visite du site
                          www.helvetfinance.ch. Elles ont notamment pour objet
                          le traitement de mes données à caractère personnel
                          (désignés ci-après par « donneés ») qui peuvent être
                          recueillies lorsque j&apos;accède au site et que je
                          complète dans les rubriques en question. Peu importe
                          si je les ai partagées avec Helvet Finance Sarl en
                          remplissant des formulaires papiers ou sous forme
                          électronique, par téléphone, par les voies de
                          communication des médias sociaux ou par tout autre
                          moyen de communication (email, WhatsApp, Facebook,
                          Twitter, LinkedIn etc.) ; et je prends note que Helvet
                          Finance Sarl n&apos;adresse aucun document par ces
                          voies et décline toute responsabilité en ce qui
                          concerne la confidentialité d&apos;une telle
                          communication.
                        </p>
                        <br />
                        <p>
                          A ce sujet, je suis expressément rendu attentif aux
                          points suivants. En accédant au site
                          www.helvetfinance.ch, je déclare les avoir compris et
                          les acceptés dans leur intégralité.
                        </p>
                      </div>
                    </section>
                    {/* <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-2"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        2. Responsables
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Le responsable du traitement des données est Helvet
                          Finance Sarl, Chemin de la Lisière 3, à Lausanne.
                          Helvet Finance Sarl est inscrit au service de commerce
                          du canton de Lausanne. e-mail de contact:{" "}
                          <span className="text-brand">
                            <NavLink href="mailto: info@helvetfinance.ch">
                              info@helvetfinance.ch
                            </NavLink>
                          </span>{" "}
                        </p>
                        <br />
                        <p>
                          Le délégué à la protection des données est le Préposé
                          fédéral à la protection des données et à la
                          transparence, Feldeggweg 1, à 3003 Berne.
                        </p>
                      </div>
                    </section> */}
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-3"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        3. Finalité de traitement
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Helvet Finance Sarl traite mes données afin de pouvoir
                          me fournir les informations et services que j’ai
                          demandés, pour améliorer son site, ses produits et ses
                          services. Il les utilise également pour pouvoir me
                          contacter, notamment pour être en mesure de me
                          proposer de nouveaux produits et/ou services.
                        </p>
                        <br />
                        <p>
                          Je prends note et accepte le fait que les
                          conversations téléphoniques avec Helvet Finance Sarl
                          sont susceptibles d’être enregistrées, par exemple à
                          des fins de contrôle de qualité et à des fins de
                          formation, et qu’il existe des mesures destinées à la
                          sécurité des bâtiments et des équipements (en
                          particulier vidéosurveillance des bâtiments et de
                          l’accès aux bureaux).
                        </p>
                        <br />
                        <p>
                          Je prends aussi note que je peux recevoir des messages
                          (p.ex. newsletter, publicités) sur les numéros ou
                          adresses que j’ai communiqué à Helvet Finance Sarl. Je
                          suis rendu attentif sur le fait que je ne devrais dès
                          lors pas communiquer mes coordonnées professionnelles
                          à Helvet Finance Sarl.
                        </p>
                        <br />
                        <p>
                          Je prends note et autorise Helvet Finance Sarl à
                          communiquer mes coordonnées personnelles afin d’être
                          contacté par leurs partenaires exclusifs assureurs
                          dans le but d’optimiser mon dossier.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-4"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        4. Transmission des données
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Je prends acte du fait que l’établissement de
                          financement peut traiter mes données pour examiner ma
                          demande ainsi qu’à des fins d’évaluation des risques
                          et de marketing (évaluation des données et
                          établissement d’un profil). En outre, d’autres
                          produits et services, y compris ceux des sociétés du
                          groupe de l’établissement de financement et d’autres
                          tiers, peuvent m’être proposés par courrier ou par
                          téléphone. Je peux révoquer à tout moment ce
                          traitement de mes données à des fins de marketing.{" "}
                          <span className="font-bold">
                            En indiquant mon adresse e-mail, j’accepte également
                            que l’établissement de financement puisse me faire
                            parvenir les offres susmentionnées par e–mail
                          </span>
                          . Dans le cadre de la communication ouverte par
                          e-mail, j’accepte expressément le risque que mes
                          données puissent être interceptées ou divulguées par
                          des tiers lors de leur transmission, ou que des tiers
                          non autorisés puissent en déduire l’existence d’une
                          relation contractuelle entre l’établissement de
                          financement et moi-même et que, de ce fait, la
                          protection des informations confidentielles ou le
                          secret professionnel du banquier ne sont pas garantis.
                          Je peux révoquer à tout moment mon consentement à
                          l’envoi électronique de messages publicitaires.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-5"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        4.1. Etablissements financiers
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Je prends acte et accepte que Helvet Finance Sarl
                          transmet ma demande pour examen à Cembra Money Bank
                          SA, Bank-now SA, CG24 ou à des autres banques ou
                          établissements financiers partenaires (désignés
                          individuellement ci-après par l’« établissement
                          financier ») par Internet, e-mail ou fax/courrier. En
                          outre, je reconnais et confirme ce qui suit :
                        </p>
                        <br />
                        <p>
                          J’autorise les établissements financiers ainsi que
                          Helvet Finance Sarl à traiter et analyser mes données
                          à des fonds de marketing et de gestion des risques, et
                          à établir des profils à cet égard. J’autorise
                          également les établissements financiers et Helvet
                          Finance Sarl à me proposer d’autres produits et
                          services (prestations d’assurances avec Axa, Swica,
                          Gestifin…), compris ceux des sociétés de son groupe ou
                          son réseau d’affaires. Je peux révoquer à tout moment
                          cette autorisation de traitement de mes données à des
                          fins de marketing ou de communication d’informations.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-6"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        4.2 Collaboration avec des intermédiaires
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Je prends acte du fait que, dans le cas de demandes
                          transmises par un intermédiaire, l’établissement de
                          financement peut échanger les informations nécessaires
                          avec cet intermédiaire dans le cadre de l’examen de la
                          demande / de la solvabilité ainsi que de la conclusion
                          et de l’exécution du contrat (p. ex. les paramètres et
                          le résultat de l’examen de la demande, la remise des
                          documents contractuels, les informations sur le statut
                          du contrat et le comportement de paiement ainsi que le
                          solde) et je délie l’établissement de financement du
                          secret professionnel du banquier dans ce cadre et dans
                          la mesure nécessaire.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-7"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        4.3. Collaboration avec des prestataires de services
                        (externalisation)
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Je prends acte du fait que l’établissement de
                          financement peut sous-traiter des services à des tiers
                          («prestataires de services»), en particulier dans le
                          domaine du traitement des processus commerciaux, de la
                          sécurité informatique et du contrôle des systèmes, de
                          l’étude et de la prospection des marchés, du calcul
                          des risques de crédit et de marché liés à l’activité
                          ainsi que de l’administration des relations
                          contractuelles (p. ex. le traitement des demandes et
                          des contrats, l’encaissement, la communication avec
                          les clients). L’établissement de financement fournit à
                          ces prestataires de services les données nécessaires
                          pour remplir leurs obligations contractuelles et peut
                          également transmettre ces données à l’étranger à cet
                          effet. Les prestataires de services, leurs
                          collaborateurs et leurs sous-traitants sont
                          contractuellement tenus de maintenir la
                          confidentialité. Les prestataires de services sont
                          généralement situés en Suisse ou au sein de l’UE/EEE,
                          mais peuvent en principe être établis dans le monde
                          entier. Si des données personnelles sont transférées
                          dans un pays qui, du point de vue de la Suisse, ne
                          dispose pas d’un niveau de protection des données
                          adéquat, l’établissement de financement prend des
                          mesures de sécurité appropriées pour garantir que les
                          données concernées sont correctement protégées
                          (notamment en appliquant des clauses standard de
                          protection des données).
                        </p>
                        <br />
                        <p>
                          Je prends acte du fait que la communication entre
                          l’établissement de financement et moi-même ou
                          l’intermédiaire peut se faire par voie électronique.
                          L’intermédiaire et l’établissement de financement ne
                          peuvent pas garantir la confidentialité des données
                          lors de leur transmission par Internet. Des tiers
                          peuvent donc en déduire l’existence ou l’existence
                          imminente d’une relation d’affaires (éventuellement
                          d’une relation bancaire) entre moi et l’établissement
                          de financement.
                        </p>
                        <br />
                        <p>
                          Pour plus d’informations sur le traitement des données
                          personnelles par l’établissement de financement,
                          veuillez consulter la déclaration de protection des
                          données sur le site Web de l’établissement de
                          financement ou vous renseigner auprès de ce dernier.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-8"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        5. Autorisation de demander des informations sur les
                        crédits
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Je confirme que toutes les informations fournies dans
                          ma demande sont complètes, à jour et exactes et
                          j’autorise l’établissement de financement à se
                          procurer des renseignements à mon sujet dans le cadre
                          de l’examen de ma demande et de l’exécution de la
                          relation contractuelle auprès de tiers, notamment
                          auprès de banques, de la centrale d’information de
                          crédit (ZEK), d’autorités (p. ex. l’office des
                          poursuites, l’office du registre foncier, les
                          administrations fiscales, le contrôle des habitants,
                          les autorités de protection de l’enfant et de
                          l’adulte), de sociétés de renseignements économiques,
                          d’intermédiaires de crédit, d’employeurs, de sociétés
                          du groupe de l’établissement de financement et, le cas
                          échéant, du centre de renseignements sur le crédit à
                          la consommation (IKO). Aux fins précitées, je délie
                          ces organismes du secret professionnel du banquier, du
                          secret postal, du secret de fonction ou du secret
                          d’affaires. Je prends acte du fait que l’établissement
                          de financement est tenu, le cas échéant, de déclarer
                          un leasing à la consommation ou un crédit à la
                          consommation à octroyer ou octroyé auprès du centre de
                          renseignements sur le crédit à la consommation (IKO).
                          J’autorise en outre l’établissement de financement à
                          déclarer la présente demande à la ZEK et, en cas
                          d’obligations légales correspondantes, à d’autres
                          organismes. Sont notamment déclarés le type, le
                          montant et les modalités de crédit ou de financement,
                          ainsi que les données personnelles du ou des preneurs
                          de leasing et les éventuels arriérés de paiement
                          qualifiés ou abus. Je reconnais que la ZEK a le droit
                          de communiquer à ses membres des renseignements sur
                          les données transmises. L’établissement de financement
                          peut refuser la demande sans fournir de motifs.Demande
                          de réaliser un diagnostique financier ou un
                          créditscoring/rating uniquement à la demande express
                          du client. Qui comprend notamment: commander et
                          commenter l’extrait de la ZEK/IKO et l’extrait CRIF ou
                          société de renseignements économiques, réaliser un
                          budget financier, conseiller sur les codes négatifs et
                          les poursuites… Cette prestation sera facturée
                          séparément pour un forfait de 250 CHF par personne
                          (environ 2 heures de travail) et ne concerne en aucun
                          cas le traitement ou le montage d‘ une demande de
                          crédit personnel qui est gratuite et sans engagement.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-9"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        6. Données relatives au partenaire
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Si j’ai fourni des informations sur mon/ma conjoint(e)
                          ou mon/ma partenaire enregistré(e) (ci-après «le
                          partenaire») dans la demande, je confirme que (i) j’ai
                          informé mon partenaire de cette demande, (ii)
                          l’établissement de financement peut vérifier les
                          informations ci-dessus en contactant directement mon
                          partenaire, et (iii) mon partenaire accepte que
                          l’établissement de financement puisse obtenir des
                          informations le concernant comme décrit ci-dessus (y
                          compris en adressant des demandes d’informations à la
                          ZEK).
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
                        7. Durée de conservation
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Helvet Finance Sarl conserve mes données dans le cadre
                          de notre relation contractuelle et pour le temps
                          correspondant à la finalité selon le chiffre 3. Elles
                          seront détruites dès qu’il s’avère qu’une relation
                          contractuelle avec Helvet Finance Sarl est exclue.
                          Dans tous les cas, les données seront conservées au
                          maximum 10 ans après la cessation de toutes relations
                          avec Helvet Finance Sarl.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-11"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        8. Mes droits
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          J’ai le droit de demander l’accès à mes données à
                          caractère personnel, la rectification ou l’effacement
                          de celles-ci, ou une restriction du traitement relatif
                          à la personne concernée. J’ai également le droit de
                          m’opposer au traitement de mes données et du droit à
                          la portabilité des données.
                        </p>
                        <br />
                        <p>
                          {" "}
                          J’ai le droit de révoquer à tout moment mon
                          consentement relatif au traitement de mes données
                          personnelles, partiellement ou intégralement,
                          notamment si celui-ci a été donné à des fins de
                          marketing ou d’envoi d’informations.
                        </p>
                        <br />
                        <p>
                          Je prends toutefois acte que Helvet Finance Sarl a
                          besoin de ces données pour accomplir ses obligations
                          contractuelles à mon encontre et que l’utilisation de
                          ces droits peut rendre difficile, voire impossible à
                          Helvet Finance Sarl d’accomplir sa tâche. Dès lors,
                          dans ce cas, Helvet Finance Sarl pourra mettre un
                          terme aux relations contractuelles.
                        </p>
                        <br />
                        <p>
                          Je peux m’adresser directement à Helvet Finance Sarl
                          (info@helvetfinance.ch) si je souhaite recevoir des
                          informations quant à mes données, et en particulier si
                          je souhaite demander leur rectification ou effacement.
                        </p>
                        <br />
                        <p>
                          Pour le reste, mes droits sont décrits dans loi
                          fédérale du 19 juin 1992 sur la protection des données
                          (LPD ; RS 235.1).
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-12"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        9. Exclusion de responsabilité
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Je prends note que Helvet Finance Sarl décline
                          expressément toute responsabilité (aussi en cas de
                          négligence) pour les dommages (directs ou indirects)
                          ou pour les pertes de quelque nature que ce soit
                          résultant de l’accès au site, de l’utilisation des
                          informations ou avis disponibles sur ce site, de
                          l’impossibilité d’accéder ou d’utiliser les
                          informations ou avis disponibles sur ce site ou pour
                          le traitement de mes données.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-13"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        10. Absence de garantie
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Helvet Finance Sarl veille à ce que les informations
                          figurant sur le site www.helvetfinance.ch soient
                          exactes à la date de leur publication. Toutefois, ni
                          Helvet Finance Sarl, ni ses partenaires ne sauraient
                          en garantir l’exactitude, la fiabilité, l’actualité et
                          l’exhaustivité en tout temps.
                        </p>
                        <br />
                        <p>
                          Helvet Finance Sarl décline expressément toute
                          responsabilité et ne donne aucune garantie quant aux
                          informations se trouvant sur le site
                          www.helvetfinance.ch et à l’absence d’erreurs ou de
                          virus sur celui-ci.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-14"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        11. Informations juridiques
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Les informations publiées sur ce site internet ne
                          représentent pas une invitation, une offre ou une
                          recommandation à acheter ou à vendre un produit, à
                          réaliser une transaction ou à procéder à tout autre
                          acte de nature juridique.
                        </p>
                        <br />
                        <p>
                          Tous les éléments de ce site appartiennent
                          exclusivement et intégralement à Helvet Finance Sarl,
                          notamment en ce qui concerne les droits d’auteur et
                          les autres droits de propriété intellectuelle. Toute
                          reproduction, transmission, modification, création de
                          liens ou utilisation de ce site nécessite l’accord
                          écrit préalable de Helvet Finance Sarl.
                        </p>
                        <br />
                        <p>
                          Ce site n’est pas destiné aux personnes soumises à une
                          juridiction interdisant la publication ou l’accès au
                          site de Helvet Finance Sarl. L’accès est interdit aux
                          personnes auxquelles s’appliquent de telles
                          restrictions. Le site www.helvetfinance.ch s’adresse
                          uniquement et exclusivement aux personnes physiques et
                          morales domiciliées et qui travaillent en Suisse ou
                          dans la Principauté du Liechtenstein.
                        </p>
                        <br />
                        <p>
                          Nous attirons votre attention sur le fait que les
                          expériences de paiement, en particulier concernant les
                          créances incontestées et impayées après la date
                          d’échéance ainsi que, le cas échéant, les informations
                          sur les poursuites et les données d’adresse seront
                          transmises à la société CRIF SA à Zurich pour usage
                          légal en sa qualité de société d’informations
                          économiques. CRIF utilisera les données pour vérifier
                          votre identité et votre solvabilité et les
                          communiquera aux tiers autorisés. Les expériences de
                          paiement peuvent être analysées par CRIF sur la base
                          de méthodes de calcul mathématiques-statistiques pour
                          la prise de décision automatisée, en particulier pour
                          l’évaluation de la solvabilité d’une personne. Pour en
                          savoir plus, veuillez consulter
                          <span className="text-brand">
                            <NavLink
                              href="https://www.mycrifdata.ch/#/dsg"
                              legacyBehavior
                            >
                              <a target="_blank"> www.mycrifdata.ch/#/dsg </a>
                            </NavLink>
                          </span>
                          Nous vous informons que les données de demande et/ou
                          de commande que vous avez indiquées seront transmises
                          à la société CRIF SA à Zurich pour vérification de
                          votre identité resp. de votre solvabilité. Pour en
                          savoir plus, veuillez consulter{" "}
                          <span className="text-brand">
                            <NavLink
                              href="https://www.mycrifdata.ch/#/dsg"
                              legacyBehavior
                            >
                              <a target="_blank"> www.mycrifdata.ch/#/dsg </a>
                            </NavLink>
                          </span>
                          Politique de WhatsApp Business:
                          <span className="text-brand">
                            <NavLink
                              href="https://www.whatsapp.com/legal/business-policy?lang=fr"
                              legacyBehavior
                            >
                              <a target="_blank" className="text-brand">
                                {" "}
                                https://www.whatsapp.com/legal/business-policy?lang=fr
                              </a>
                            </NavLink>
                          </span>
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-15"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        12. Modification des présentes conditions
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Les présentes conditions d’utilisation sont
                          susceptibles d’être modifiées ou complétées à tout
                          moment de manière unilatérale par Helvet Finance Sarl,
                          et sans préavis. J’accepte et prends note que c’est la
                          version actuelle des conditions d’utilisation qui est
                          publiée sur le site qui fait foi.
                        </p>
                        <br />
                        <p>
                          Sur le vu de ce qui précède, je prends note que Helvet
                          Finance Sarl m’invite à consulter régulièrement les
                          conditions d’utilisation.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-16"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        13. Langue
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          En cas de contradiction entre les différentes versions
                          linguistiques des présentes conditions d’utilisation,
                          la version française fait foi.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-17"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        14. For judiciaire et droit applicable
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Pour tous les litiges entre les utilisateurs de ce
                          site et Helvet Finance Sarl qui résultent de
                          l’utilisation ou de la visite du site, ou pour tout
                          litige relatif au traitement des données, les
                          tribunaux de la ville de Lausanne sont convenus comme
                          for judiciaire exclusif. Helvet Finance Sarl est libre
                          d’engager des poursuites également au domicile/siège
                          de l’utilisateur. Le droit suisse s’applique.
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-18"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        15. Surendettement
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Je prends note que l’octroi d’un{" "}
                          <span className="text-brand">
                            <NavLink
                              href="https://multicredit.ch/fr/glossary/credit/"
                              legacyBehavior
                            >
                              <a target="_blank">crédit</a>
                            </NavLink>
                          </span>{" "}
                          est interdit s’il occasionne
                          <span className="text-brand">
                            <NavLink
                              href="https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/fr"
                              legacyBehavior
                            >
                              <a target="_blank">
                                {" "}
                                le surendettement (art. 3 LCD).{" "}
                              </a>
                            </NavLink>
                          </span>
                        </p>
                      </div>
                    </section>
                    <section
                      className="flex flex-col items-start gap-4 py-4 border border-[rgba(255,255,255,0.08)]"
                      id="section-19"
                    >
                      <h3 className="legal_titles text-xxl font-bold">
                        16. Confirmation
                      </h3>
                      <div className="legal_contents leading-[1.5] opacity-[0.72]">
                        <p>
                          Je confirme par la présente avoir lu les informations
                          juridiques dans leur intégralité et déclare les
                          accepter en tous points.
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
