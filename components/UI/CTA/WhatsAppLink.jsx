import WhatsAppIcon from "@mui/icons-material/WhatsApp";

export default function WhatsAppLink({ className = "", children = "WhatsApp" }) {
  return (
    // WildJar compares the entire class attribute, so keep this wrapper's class exact.
    // display: contents preserves the link's placement in flex layouts.
    <span className="skip-trkcall" style={{ display: "contents" }}>
      <a
        className={`whatsapp-link ${className}`}
        href="https://wa.me/642102613991"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Prime Taxis on WhatsApp"
      >
        <WhatsAppIcon aria-hidden="true" />
        <span>{children}</span>
      </a>
    </span>
  );
}
