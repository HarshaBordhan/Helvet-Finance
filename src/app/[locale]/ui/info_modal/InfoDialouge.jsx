import * as Dialog from '@radix-ui/react-dialog';
import Link from "next/link";
import { useEffect } from 'react';

export function InfoDialouge({ isDialogOpen }) {

  return (
    <Dialog.Root open={isDialogOpen} onOpenChange={() => { }}>
      <Dialog.Portal>
        {/* Dialog Overlay */}
        <Dialog.Overlay
          className="fixed inset-0 overflow-hidden"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 50 }}
        />
        {/* Dialog Content */}
        <Dialog.Content
          className="fixed top-[50%] left-[50%] max-w-[920px] w-[95%] max-h-[90vh] bg-white p-10 md:p-6 rounded-lg transform -translate-x-1/2 -translate-y-1/2 z-50 shadow-lg outline-none focus:outline-none focus:ring-0 border-0 overflow-y-auto"
        >
          {/* Scrollable Container */}
          <div className="max-h-[calc(90vh-48px)]">
            <div className="space-y-4">
              <p className="text-gray-800 leading-relaxed">
                En raison d&apos;un litige en cours, les pages et les fonctions disponibles sur le site web d&apos;Helvet Finance sont bloquées. Nous tenons également à vous informer que toutes les autres adresses e-mail : @helvet-finance.ch, @helvetfinance.ch, etc... ne peuvent constituer ou remplacer aucun droit ou obligation des sites web susmentionnés. Par conséquent, nous déclinons toute responsabilité et toute obligation pour toute relation juridique qui aurait pu exister dans le passé avec la société Helvet Finance Sarl ou sa gérance.
              </p>
              <p className="text-gray-800">
                En cas de réclamation, vous pouvez l&apos;adresser à l&apos;adresse suivante :{' '}
                <span className="">
                  <Link
                    href="mailto:info@helvetfinance.ch"
                  >
                    <span className='text-[#EF4444] cursor-pointer'>info@helvetfinance.ch</span>
                  </Link>
                </span>
              </p>
            </div>

            {/* Divider */}
            <div className="border-t my-6" style={{ borderColor: 'rgba(0, 0, 0, 0.16)' }}></div>

            {/* German Section */}
            <div className="space-y-4">
              <p className="text-gray-800 leading-relaxed">
                Aufgrund eines laufenden Rechtsstreits sind die Seiten und Funktionen, die auf der Helvet Finance-Website zur Verfügung stehen, gesperrt. Wir möchten Sie auch darauf hinweisen, dass alle anderen E-Mail-Adressen: @helvet-finance.ch, @helvetfinance.ch, etc... keine Rechte oder Pflichten der oben genannten Webseiten darstellen oder ersetzen können. Daher lehnen wir jegliche Verantwortung und Haftung für jegliche Rechtsbeziehungen ab, die in der Vergangenheit mit dem Unternehmen Helvet Finance Sarl oder seiner Geschäftsführung bestanden haben könnten.
              </p>
              <p className="text-gray-800">
                Im Falle einer Beschwerde können Sie diese an folgende Adresse richten: {' '}
                <span className="">
                  <Link
                    href="mailto:info@helvetfinance.ch"
                  >
                    <span className='text-[#EF4444] cursor-pointer'>info@helvetfinance.ch</span>
                  </Link>
                </span>
              </p>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
