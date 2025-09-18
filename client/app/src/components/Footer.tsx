import { Logo } from "./Logo";
import { Link } from "./ui/Link";

import FacebookIcon from "@/icons/facebook.svg";
import WhatsAppIcon from "@/icons/whatsapp.svg";
import InstagramIcon from "@/icons/instagram.svg";
import FebacapitalIcon from "@/icons/febacapital.svg";

export const Footer = () => {
  return (
    <footer className="bg-black text-white pt-[81px] md:pt-[74px] pb-[22px]">
      <div className="flex flex-col px-6 md:px-0 md:flex-row max-w-7xl mx-auto justify-between gap-15 md:gap-20">
        <div className="flex flex-col gap-6 text-white text-xs max-w-[220px] leading-[160%]">
          <Logo variant="mono" className="invert opacity-50" width={108} />
          <div>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur.
          </div>
        </div>
        <div className="uppercase">
          <div className="text-secondary-400 text-sm font-bold mb-4">
            Navegue no site
          </div>
          <ul className="text-white [&_a]:text-xs leading-1 flex flex-col gap-4">
            <li>
              <Link href="#home" variant="secondary">
                Home
              </Link>
            </li>
            <li>
              <Link href="#sobre" variant="secondary">
                Sobre a Liva
              </Link>
            </li>
            <li>
              <Link href="#sobre" variant="secondary">
                Empreendimentos
              </Link>
            </li>
            <li>
              <Link href="#noticias" variant="secondary">
                Notícias
              </Link>
            </li>
            <li>
              <Link href="#contato" variant="secondary">
                Contato
              </Link>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-6 -mt-4 md:mt-0">
          <div className="mt-auto text-white text-xs leading-1 font-medium">
            Acompanhe nas redes
          </div>
          <ul className="mb-4 flex items-center gap-[14px] [&_a]:text-white">
            <li>
              <Link href="#facebook">
                <FacebookIcon className="size-6" />
              </Link>
            </li>
            <li>
              <Link href="#instagram">
                <InstagramIcon className="size-6" />
              </Link>
            </li>
          </ul>
        </div>
        <div className="-mt-9 md:mt-0 flex flex-col justify-between text-white max-w-[227px] text-left md:text-right">
          <div className="text-xs font-medium">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore
          </div>
          <address className="flex flex-col gap-1 not-italic [&_a]:hover:text-secondary-500 [&_a]">
            <a
              href="tel:+551199099091"
              className="mt-4 md:mt-0 text-sm font-bold"
            >
              (11) 9909-9091
            </a>
            <a
              href="mailto:contato@liva.com.br"
              className="text-sm font-medium text-secondary-100"
            >
              contato@liva.com.br
            </a>
            <a
              href="#whatsapp"
              className="md:ml-auto my-4 justify-center py-3 px-5 rounded-sm flex gap-2 items-center bg-secondary-500 text-white text-xs uppercase font-light hover:!text-white hover:bg-secondary-600 max-w-[138px]"
            >
              <WhatsAppIcon className="size-[18px]" />
              WhatsApp
            </a>
          </address>
        </div>
      </div>
      <div className="px-6 md:px-0 w-full mx-auto max-w-7xl flex items-center gap-4 justify-between pt-5 pb-1 md:pb-0 mt-6 border-t border-[#1C1C1C]">
        <small className="max-w-[125px] md:max-w-none inline-block text-xs text-[#6F6F6F] leading-[17px]">
          Liva © 2022 Todos os direitos reservados.
        </small>
        <a href="https://www.febacapital.com/" rel="external" target="_blank">
          <FebacapitalIcon className="w-[80px] opacity-30" />
        </a>
      </div>
    </footer>
  );
};
