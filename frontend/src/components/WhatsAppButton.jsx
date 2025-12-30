import './WhatsAppButton.css';

function WhatsAppButton() {
  const phoneNumber = "9199911755552"; // Party Comfort WhatsApp number
  const message = "Hello Party Comfort! I'm interested in your event planning services.";
  
  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="whatsapp-float" onClick={handleWhatsAppClick}>
      <div className="whatsapp-icon">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 0C7.164 0 0 7.164 0 16c0 2.834.745 5.49 2.048 7.792L0 32l8.384-2.016A15.923 15.923 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0z" fill="#25D366"/>
          <path d="M25.2 22.7c-.4 1.1-2 2.1-3.3 2.4-.9.2-2 .3-5.8-1.2-4.9-2-8-7-8.3-7.3-.3-.3-2.2-2.9-2.2-5.5s1.4-3.9 1.9-4.4c.5-.5 1.1-.7 1.5-.7h1.1c.4 0 .9 0 1.3 1 .4 1 1.4 3.4 1.5 3.7.1.2.2.5 0 .8-.1.3-.2.5-.4.7-.2.2-.4.5-.6.6-.2.2-.4.4-.2.8.2.4 1 1.7 2.2 2.7 1.5 1.3 2.8 1.7 3.2 1.9.4.2.6.1.8-.1.2-.2.9-1.1 1.2-1.4.2-.4.5-.3.8-.2.3.1 2.1 1 2.5 1.2.4.2.6.3.7.4.1.2.1 1.1-.3 2.2z" fill="#fff"/>
        </svg>
      </div>
      <span className="whatsapp-tooltip">Chat with us on WhatsApp</span>
    </div>
  );
}

export default WhatsAppButton;