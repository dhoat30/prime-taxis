import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppLink from "./WhatsAppLink";

export default function MobileCallBar() {
  return (
    <>
      <div className="mobile-call-bar">
        <a href="tel:+642102613991">
          <PhoneIcon aria-hidden="true" />
          <span>Call now</span>
        </a>
        <WhatsAppLink />
      </div>
      <WhatsAppLink className="whatsapp-link--floating" />
    </>
  );
}
