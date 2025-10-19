"use client";

import React, { useEffect, useState } from "react";
import Faq from "react-faq-component";
import SmallContainer from "../ui/layout/SmallContainer";
import { BaseLayout } from "../ui/layout/BaseLayout";
import { DownArrow } from "../ui/icons/Logos";
import "./index.css";

const data = {
  rows: [
    {
      id: "1",
      title:
        "1. Quels sont les types de crédits à la consommation disponibles en Suisse ?",
      content: `Les principaux types de crédits à la consommation en Suisse incluent les prêts personnels, les crédits renouvelables et les prêts auto.`,
    },
    {
      id: "2",
      title:
        "2. Comment puis-je faire une demande de crédit à la consommation ?",
      content:
        "Vous pouvez soumettre votre demande en ligne sur le site web, par téléphone. Nous proposons un calculateur directement sur la page principale du site.",
    },
    {
      id: "3",
      title:
        "3. Quels sont les critères d'admissibilité pour un crédit à la consommation ?",
      content: `Les critères varient, mais généralement, ils incluent votre historique de crédit, vos revenus, votre stabilité professionnelle et vos dépenses mensuelles.`,
    },
    {
      id: "4",
      title: "4. Quel est le montant maximum que je peux emprunter ?",
      content: `Le montant maximum dépend de divers facteurs, y compris votre capacité de remboursement et les politiques du prêteur. Il est généralement spécifié lors de la demande.`,
    },
    {
      id: "5",
      title:
        "5. Quelle est la durée typique d'un crédit à la consommation en Suisse ?",
      content: `La durée varie, mais elle se situe généralement entre 12 et 84 mois. Vous pouvez choisir la période qui correspond le mieux à votre capacité de remboursement.`,
    },
    {
      id: "6",
      title: "6. Comment est déterminé le taux d'intérêt de mon prêt ?",
      content: `Le taux d'intérêt dépend de votre historique de crédit, du montant emprunté, de la durée du prêt et des politiques du prêteur. Un bon historique de crédit peut vous aider à obtenir un taux plus avantageux.`,
    },
    {
      id: "7",
      title: "7. Qu'est-ce qu'un taux d'intérêt fixe et variable ?",
      content: `Un taux d'intérêt fixe reste constant, offrant des paiements mensuels prévisibles. Un taux d'intérêt variable peut changer en fonction des conditions du marché, entraînant des variations dans les paiements.`,
    },
    {
      id: "8",
      title: "8. Comment puis-je améliorer mes chances d'approbation ?",
      content: `Maintenez un bon historique de crédit, fournissez des informations financières précises et démontrez votre capacité à rembourser le prêt.`,
    },
    {
      id: "9",
      title:
        "9. Quels sont les documents nécessaires pour la demande de crédit ?",
      content: `Les documents requis varient, mais généralement, vous aurez besoin de pièces justificatives de revenus, de relevés bancaires et d'une pièce d'identité.`,
    },
    {
      id: "10",
      title:
        "10. Quel est le délai moyen de traitement d'une demande de crédit ?",
      content: `Le délai varie selon le prêteur, mais la plupart traitent les demandes dans les 48h ouvrables suivant la réception de tous les documents requis.`,
    },
    {
      id: "11",
      title:
        "11. Quel est le délai légal de rétractation pour un crédit à la consommation ?",
      content: `Le délai de rétractation légal est de 14 jours à compter de la signature du contrat. Vous avez le droit de revenir sur votre décision sans donner de raison.`,
    },
    {
      id: "12",
      title: "12. Puis-je annuler ma demande après l'approbation ?",
      content: `Après l'approbation, vous pouvez annuler votre demande pendant la période de rétractation légale. Au-delà de cette période, les conditions d'annulation peuvent varier selon le prêteur.`,
    },
    {
      id: "13",
      title: "13. Comment sont effectués les remboursements ?",
      content: `Les remboursements peuvent être effectués par prélèvement automatique, virement bancaire ou autre méthode convenu avec le prêteur.`,
    },
    {
      id: "14",
      title: "14. Puis-je rembourser mon prêt par anticipation ?",
      content: `La plupart des prêteurs permettent le remboursement anticipé, mais des frais peuvent s'appliquer. Consultez les conditions spécifiques du prêteur.`,
    },
    {
      id: "15",
      title:
        "15. Que se passe-t-il si je ne peux pas effectuer un paiement à temps ?",
      content: `Contactez immédiatement votre prêteur pour discuter d'arrangements de paiement alternatifs. Ignorer les paiements peut entraîner des frais supplémentaires et des conséquences sur votre crédit.`,
    },
    {
      id: "16",
      title:
        "16. Les paiements manqués affectent-ils mon historique de crédit ?",
      content: `Oui, les paiements manqués peuvent avoir un impact négatif sur votre historique de crédit. Il est crucial de communiquer avec le prêteur en cas de difficultés financières.`,
    },
    {
      id: "17",
      title: "17. Puis-je emprunter si j'ai un mauvais historique de crédit ?",
      content: `Certains prêteurs offrent des options pour les emprunteurs ayant un mauvais historique de crédit, mais les taux d'intérêt peuvent être plus élevés.`,
    },
    {
      id: "18",
      title: "18. Mon taux d'intérêt peut-il changer après l'approbation ?",
      content: `Si vous avez un taux d'intérêt fixe, il restera constant. Avec un taux variable, il peut fluctuer en fonction des conditions du marché.`,
    },
    {
      id: "19",
      title: "19. Comment puis-je vérifier l'état de ma demande ?",
      content: `La plupart des prêteurs fournissent un accès en ligne pour suivre l'état de votre demande. Vous pouvez également contacter leur service client.`,
    },
    {
      id: "20",
      title: "20. Puis-je faire une demande conjointe avec un co-emprunteur ?",
      content: `Oui, certaines institutions financières permettent les demandes conjointes, ce qui peut renforcer vos chances d'approbation.`,
    },
    {
      id: "21",
      title:
        "21. Comment puis-je protéger mes informations personnelles lors de la demande en ligne ?",
      content: `Assurez-vous que le site Web du prêteur est sécurisé (https://) et lisez leur politique de confidentialité. Ne partagez jamais d'informations sensibles par e-mail.`,
    },
    {
      id: "22",
      title:
        "22. Quels sont les avantages de consolider mes dettes avec un prêt à la consommation ?",
      content: `La consolidation de dettes peut simplifier vos paiements en regroupant plusieurs dettes en un seul prêt avec un paiement mensuel unique.`,
    },
    {
      id: "23",
      title: "23. Y a-t-il des frais associés à la demande de crédit ?",
      content: `Certains prêteurs facturent des frais de traitement. Assurez-vous de comprendre tous les frais associés à votre prêt.`,
    },
    {
      id: "24",
      title:
        "24. Quelles sont les conséquences fiscales d'un crédit à la consommation ?",
      content: `En général, les intérêts sur les crédits à la consommation ne sont pas déductibles d'impôt en Suisse. Consultez un conseiller fiscal pour des informations spécifiques.`,
    },
    {
      id: "25",
      title:
        "25. Puis-je modifier les termes de mon prêt après l'approbation ?",
      content: `Certains prêteurs peuvent permettre des modifications, mais cela dépend de leurs politiques. Contactez-les directement pour discuter des options.`,
    },
    {
      id: "26",
      title: "26. Comment puis-je calculer le coût total de mon prêt ?",
      content: `Demandez au prêteur de vous fournir un tableau d'amortissement qui détaille les paiements mensuels, le montant des intérêts et le solde restant.`,
    },
    {
      id: "27",
      title:
        "27. Les indépendants peuvent-ils obtenir un crédit à la consommation ?",
      content: `Oui, les travailleurs indépendants peuvent être éligibles, mais les critères peuvent être différents. Vous devrez peut-être fournir des preuves de revenus stables.`,
    },
    {
      id: "28",
      title:
        "28. Puis-je demander un report de paiement en cas de difficultés financières temporaires ?",
      content: `Certains prêteurs offrent des plans de report de paiement, mais cela dépend de leurs politiques spécifiques.`,
    },
    {
      id: "29",
      title:
        "29. Mon historique de crédit suisse est-il différent de celui d'autres pays ?",
      content: `Oui, le système de notation de crédit peut varier d'un pays à l'autre. Les prêteurs suisses utilisent généralement le système de scoring de crédit suisse.`,
    },
    {
      id: "30",
      title:
        "30. Quelles sont les alternatives au crédit à la consommation en Suisse ?",
      content: `Des alternatives peuvent inclure l'utilisation d'une carte de crédit, l'épargne préalable pour le projet, ou l'exploration d'autres options de prêt personnel.`,
    },
  ],
};

const config = {
  // animate: true,
  // arrowIcon: "V",
  // tabFocus: true
};

export default function FAQ() {
  const [clicked, setClicked] = useState(false);

  return (
    <BaseLayout>
      <section>
        <div className="py-[8%]">
          <SmallContainer>
            <div className="faq_wrapper w-4/5 mx-auto md:w-full">
              <h2 className="section-title mb-10 heading-4">
                Frequently Asked Questions (FAQ)
              </h2>

              <div className="faq-style-wrapper">
                <Faq data={data} config={config} />
                <div className="flex flex-col py-3 border-b border-[#c7cccc] justify-start items-stretch">
                  <div
                    className="question flex justify-between items-center gap-4 py-3 h-auto cursor-pointer"
                    onClick={() => setClicked(!clicked)}
                  >
                    <span className="text-lg font-semibold leading-[1.2]">
                      31. Pouvez-vous me fournir un exemple de tableau
                      d&apos;amortissement pour mieux comprendre comment
                      fonctionne le remboursement du crédit à la consommation ?
                    </span>
                    <span
                      className={`faq_arrow ${
                        clicked ? "rotate-0" : "rotate-[-180deg]"
                      } w-6 h-6`}
                    >
                      <DownArrow />
                    </span>
                  </div>
                  <div
                    className={`answer_wrapper w-full grid ${
                      clicked ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="answer py-3">
                        <div className="grid grid-cols-5 p-5 gap-2">
                          <div className="flex flex-col gap-2">
                            <div className="font-bold">Mois</div>
                            <div>1</div>
                            <div>2</div>
                            <div>3</div>
                            <div>...</div>
                            <div>36</div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <div className="font-bold">Paiement Mensuel</div>
                            <div>500 CHF</div>
                            <div>500 CHF</div>
                            <div>500 CHF</div>
                            <div>...</div>
                            <div>500 CHF</div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <div className="font-bold">Partie Principale</div>
                            <div>300 CHF</div>
                            <div>305 CHF</div>
                            <div>310 CHF</div>
                            <div>...</div>
                            <div>495 CHF</div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <div className="font-bold">Intérêts</div>
                            <div>200 CHF</div>
                            <div>195 CHF</div>
                            <div>190 CHF</div>
                            <div>...</div>
                            <div>5 CHF</div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <div className="font-bold">Solde Restant</div>
                            <div>10,700 CHF</div>
                            <div>10,395 CHF</div>
                            <div>10,085 CHF</div>
                            <div>...</div>
                            <div>0 CHF</div>
                          </div>
                        </div>
                        <p className="text-base font-normal leading-[1.5]">
                          Dans cet exemple, le montant emprunté est remboursé en
                          versements mensuels fixes de 500 CHF. Chaque mois, une
                          partie de ce montant est allouée au remboursement du
                          capital (partie principale) et une autre partie aux
                          intérêts. Le solde restant diminue progressivement
                          jusqu&apos;à ce qu&apos;il atteigne zéro à la fin de
                          la période de remboursement de 36 mois.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SmallContainer>
        </div>
      </section>
    </BaseLayout>
  );
}
