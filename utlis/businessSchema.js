const siteUrl = "https://primetaxis.co.nz";
const businessId = `${siteUrl}/#business`;
const areaServed = {
  "@type": "Place",
  name: "Waiheke Island, Auckland, New Zealand",
};

export const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: "Prime Taxis",
      alternateName: "Waiheke Prime Taxis",
      url: siteUrl,
      telephone: "+642102613991",
      email: "waihekeprimetaxis@gmail.com",
      logo: `${siteUrl}/logo.png`,
      image: `${siteUrl}/services/taxi.jpg`,
      description: "Local taxi rides, ferry pickups, island tours and group shuttle services on Waiheke Island.",
      areaServed,
      sameAs: ["https://www.instagram.com/waiheke_primetour/"],
    },
    {
      "@type": "TaxiService",
      "@id": `${siteUrl}/#taxi-service`,
      name: "Waiheke Island Taxi Service",
      url: siteUrl,
      provider: { "@id": businessId },
      areaServed,
      serviceType: "Taxi rides and Matiatia ferry pickups",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: `${siteUrl}/#book-a-taxi`,
        servicePhone: {
          "@type": "ContactPoint",
          telephone: "+642102613991",
          contactType: "Bookings",
        },
      },
    },
  ],
};
