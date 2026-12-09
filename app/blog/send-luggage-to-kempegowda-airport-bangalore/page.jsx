import LuggagePickupAndDrop from '@/page/blogs/luggagepickupanddrop';
import React from 'react';

export const metadata = {
  title: "Luggage Pickup and Drop to Bangalore Airport (BLR) | Frisbi ",
  description:
    "Book luggage pickup and drop to Kempegowda Airport (BLR) from anywhere in Bengaluru. Door-to-door, early-morning & late-night pickup and drop, free quote.",
  keywords: [
    "luggage pickup and drop to Bangalore airport",
    "luggage delivery to Kempegowda International Airport",
    "door-to-door luggage delivery Bangalore airport",
    "late night luggage pickup and drop Bangalore",
    "international luggage delivery Bangalore ",
    "excess baggage alternative Bangalore airport",
    "how to send luggage to Kempegowda airport before a flight",
    "same day luggage delivery to Bangalore airport",
    "baggage weight limit international flight",
    "send luggage from home to Devanahalli airport"
  ],

  alternates: {
    canonical: "https://frisbi.in/blog/send-luggage-to-kempegowda-airport-bangalore",
  },

  robots: {
    index: true,
    follow: true,
  },
};

function page() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BlogPosting",
                "@id": "https://frisbi.in/blog/send-luggage-to-kempegowda-airport-bangalore/#article",
                "isPartOf": {
                  "@id": "https://frisbi.in/blog/send-luggage-to-kempegowda-airport-bangalore/#webpage"
                },
                "headline": "Luggage Pickup and Drop to Kempegowda International Airport (BLR) from Anywhere in Bengaluru",
                "description": "Book luggage pickup and drop to Kempegowda Airport (BLR) from anywhere in Bengaluru. Door-to-door, early-morning & late-night pickup and drop, free quote.",
                "mainEntityOfPage": "https://frisbi.in/blog/send-luggage-to-kempegowda-airport-bangalore",
                "publisher": {
                  "@id": "https://frisbi.in/#organization"
                },
                "author": {
                  "@id": "https://frisbi.in/#organization"
                }
              },
              {
                "@type": "WebPage",
                "@id": "https://frisbi.in/blog/send-luggage-to-kempegowda-airport-bangalore/#webpage",
                "url": "https://frisbi.in/blog/send-luggage-to-kempegowda-airport-bangalore",
                "name": "Luggage Pickup and Drop to Bangalore Airport (BLR) | Frisbi",
                "description": "Book luggage pickup and drop to Kempegowda Airport (BLR) from anywhere in Bengaluru. Door-to-door, early-morning & late-night pickup and drop, free quote.",
                "isPartOf": {
                  "@id": "https://frisbi.in/#website"
                },
                "about": {
                  "@id": "https://frisbi.in/#organization"
                },
                "breadcrumb": {
                  "@id": "https://frisbi.in/blog/send-luggage-to-kempegowda-airport-bangalore/#breadcrumb"
                }
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://frisbi.in/blog/send-luggage-to-kempegowda-airport-bangalore/#breadcrumb",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://frisbi.in"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Blog",
                    "item": "https://frisbi.in/blog"
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "Luggage Pickup and Drop to Bangalore Airport (BLR)",
                    "item": "https://frisbi.in/blog/send-luggage-to-kempegowda-airport-bangalore"
                  }
                ]
              }
            ]
          })
        }}
      />
      <LuggagePickupAndDrop />
    </div>
  );
}

export default page;






