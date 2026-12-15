import StandardVsPremium from '@/page/blogs/standardVsPremium';
import React from 'react';

export const metadata = {
  title: " Standard vs Express vs Premium Luggage Delivery | Frisbi ",
  description:
    "Compare Standard, Express and Premium luggage delivery to see which suits your trip, timeline and budget. Check your delivery cost with Frisbi’s calculator.",
  keywords: [
    " luggage delivery service, door to door luggage delivery",
    " express luggage delivery",
    " premium luggage delivery",
    "standard luggage delivery",
    "luggage pickup and delivery",
    "luggage delivery cost, baggage delivery service",
    "door to door luggage pickup in Bangalore",
    "how much does luggage delivery cost in India",
    "send luggage ahead of trip India",
    "urgent luggage delivery India",
    "white glove luggage delivery India",
    "luggage delivery vs excess baggage charges",
    "which luggage delivery option is best."
  ],

  alternates: {
    canonical: "https://frisbi.in/blog/standard-vs-express-vs-premium-luggage-delivery",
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
                "@id": "https://frisbi.in/blog/standard-vs-express-vs-premium-luggage-delivery/#article",
                "isPartOf": {
                  "@id": "https://frisbi.in/blog/standard-vs-express-vs-premium-luggage-delivery/#webpage"
                },
                "headline": "Standard vs Express vs Premium Luggage Delivery: Which Service Fits Your Trip?",
                "description": "Compare Standard, Express and Premium luggage delivery to see which suits your trip, timeline and budget. Check your delivery cost with Frisbi’s calculator.",
                "mainEntityOfPage": "https://frisbi.in/blog/standard-vs-express-vs-premium-luggage-delivery",
                "publisher": {
                  "@id": "https://frisbi.in/#organization"
                },
                "author": {
                  "@id": "https://frisbi.in/#organization"
                }
              },
              {
                "@type": "WebPage",
                "@id": "https://frisbi.in/blog/standard-vs-express-vs-premium-luggage-delivery/#webpage",
                "url": "https://frisbi.in/blog/standard-vs-express-vs-premium-luggage-delivery",
                "name": "Standard vs Express vs Premium Luggage Delivery | Frisbi",
                "description": "Compare Standard, Express and Premium luggage delivery to see which suits your trip, timeline and budget. Check your delivery cost with Frisbi’s calculator.",
                "isPartOf": {
                  "@id": "https://frisbi.in/#website"
                },
                "about": {
                  "@id": "https://frisbi.in/#organization"
                },
                "breadcrumb": {
                  "@id": "https://frisbi.in/blog/standard-vs-express-vs-premium-luggage-delivery/#breadcrumb"
                }
              },
              {
                "@type": "BreadcrumbList",
                "@id": "https://frisbi.in/blog/standard-vs-express-vs-premium-luggage-delivery/#breadcrumb",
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
                    "name": "Standard vs Express vs Premium Luggage Delivery",
                    "item": "https://frisbi.in/blog/standard-vs-express-vs-premium-luggage-delivery"
                  }
                ]
              }
            ]
          })
        }}
      />
      <StandardVsPremium />
    </div>
  );
}

export default page;






