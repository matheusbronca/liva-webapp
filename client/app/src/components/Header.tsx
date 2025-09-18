import { Logo } from "./Logo";
import { Link } from "./ui/Link";

import FacebookIcon from "@/icons/facebook.svg";
import WhatsAppIcon from "@/icons/whatsapp.svg";
import InstagramIcon from "@/icons/instagram.svg";
import { MobileMenu } from "./MobileMenu";
import { MobileMenuTrigger } from "./MobileMenu/MobileMenuTrigger";

export const Header = () => {
  return (
    <>
      <header className="sticky top-0 md:static bg-white p-6 md:py-5 shadow-sm shadow-black/5 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/">
            <Logo width={108} />
          </Link>
          <nav className="hidden md:block">
            <ul className="uppercase flex gap-10">
              <li>
                <Link href="#">Home</Link>
              </li>
              <li>
                <Link href="#sobre">Sobre a Liva</Link>
              </li>
              <li>
                <Link href="#empreendimentos">Empreendimentos</Link>
              </li>
              <li>
                <Link href="#noticias">Notícias</Link>
              </li>
              <li>
                <Link href="#contato">Contato</Link>
              </li>
            </ul>
          </nav>
          <div className="hidden md:flex items-center gap-14">
            <ul className="flex items-center gap-[14px]">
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
            <a
              href="#whatsapp"
              className="py-3 px-5 rounded-sm flex gap-2 text-xs items-center bg-secondary-500 text-white font-light uppercase hover:text-white hover:bg-secondary-600"
            >
              <WhatsAppIcon className="size-[18px]" />
              WhatsApp
            </a>
          </div>
          <MobileMenuTrigger />
        </div>
      </header>
      <MobileMenu />
    </>
  );
};
