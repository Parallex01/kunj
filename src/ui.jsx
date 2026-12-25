import { useState } from "react";

// Illustrative stock photography used until Kunj's own property photos are available.
const photo = (id, width=1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const imageLibrary = {
  "hero/hero.jpg": photo("photo-1616486338812-3dadae4b4ace"),
  "hero/tour.jpg": photo("photo-1600607687939-ce8a6c25118c"),
  "hero/nearby.jpg": photo("photo-1600585154340-be6161a56a0c"),
  "hero/about-1.jpg": photo("photo-1600210492486-724fe5c67fb0"),
  "hero/about-2.jpg": photo("photo-1600607687920-4e2a09cf159d"),
  "hero/about-3.jpg": photo("photo-1618221195710-dd6b41faaea6"),
  "rooms/single-01.jpg": photo("photo-1615874694520-474822394e73"),
  "rooms/single-02.jpg": photo("photo-1616486029423-aaa4789e8c9a"),
  "rooms/single-03.jpg": photo("photo-1600566753086-00f18fb6b3ea"),
  "rooms/single-04.jpg": photo("photo-1600607687644-c7171b42498f"),
  "rooms/double-01.jpg": photo("photo-1600210492486-724fe5c67fb0"),
  "rooms/double-02.jpg": photo("photo-1618221195710-dd6b41faaea6"),
  "rooms/double-03.jpg": photo("photo-1600607687939-ce8a6c25118c"),
  "rooms/bath.jpg": photo("photo-1600566753086-00f18fb6b3ea"),
  "rooms/balcony.jpg": "https://uslugi-remontowe-balkon.pl/pictures/nowoczesny-balkon-w-bloku.webp",
  "amenities/room.jpg": photo("photo-1615874694520-474822394e73"),
  "amenities/kitchen.jpg": "/images/amenities/shared-kitchen.png",
  "amenities/dining.jpg": "https://resource.rentcafe.com/image/upload/q_auto%2Cf_auto%2Cc_limit%2Cw_1200/s3/2/110939/p2083068_08_1_photogallery.jpg",
  "amenities/common.jpg": "https://p2.trrsf.com/image/fget/cf/940/0/images.terra.com/2023/08/03/452515777-lavanderias-debate-sobre-o-comodo-apartamentos-menores-studio-guadix-06.jpg",
  "amenities/safety.jpg": photo("photo-1600585154340-be6161a56a0c"),
  "food/breakfast.jpg": photo("photo-1540189549336-e6e99c3679fe", 1000),
  "food/lunch.jpg": photo("photo-1546069901-ba9599a7e63c", 1000),
  "food/snacks.jpg": "https://popmenucloud.com/cdn-cgi/image/width%3D1920%2Cheight%3D1920%2Cformat%3Dauto%2Cfit%3Dscale-down/dwzuhlsi/571de4db-37cf-454c-87b3-63a068d93d6a.jpeg",
  "food/dinner.jpg": photo("photo-1504674900247-0877df9cc836", 1000),
  "food/dining.jpg": "https://resource.rentcafe.com/image/upload/q_auto%2Cf_auto%2Cc_limit%2Cw_1200/s3/2/110939/p2083068_08_1_photogallery.jpg",
  "location/Grocery.jpg": photo("photo-1542838132-92c53300491e", 700),
  "location/Restaurants & cafes.jpg": photo("photo-1517248135467-4c7edcad34c4", 700),
  "location/Clinic.jpg": photo("photo-1519494026892-80bbd2d6fd0d", 700),
  "location/Pharmacy.jpg": photo("photo-1576602976047-174e57a47881", 700),
  "location/Hospital.jpg": photo("photo-1586773860418-d37222d8fce3", 700),
  "location/Transport.jpg": photo("photo-1509749837427-ac94a2553d0e", 700),
  "location/Essentials.jpg": photo("photo-1556742049-0cfed4f6a45d", 700),
};

export function Img({ src, alt, className = "" }) {
  const [bad, setBad] = useState(false);
  const url = imageLibrary[src] || (src.includes("-bath.jpg") ? imageLibrary["rooms/bath.jpg"] : src.includes("-balcony.jpg") ? imageLibrary["rooms/balcony.jpg"] : imageLibrary["hero/hero.jpg"]);
  return <div className={`pic ${className}`}>{bad ? <div className="ph" role="img" aria-label={alt}><span className="ph-title">{alt}</span><span>Photo temporarily unavailable</span></div>
    : <img src={url} alt={alt} loading="lazy" onError={() => setBad(true)} />}</div>;
}
const pageHero = title => title.toLowerCase().includes("location") ? "hero/nearby.jpg" : title.toLowerCase().includes("about") ? "hero/about-1.jpg" : title.toLowerCase().includes("contact") ? "hero/about-3.jpg" : title.toLowerCase().includes("notice") ? "hero/about-2.jpg" : title.toLowerCase().includes("room") || title.toLowerCase().includes("tour") ? "hero/tour.jpg" : title.toLowerCase().includes("stay") ? "hero/hero.jpg" : "amenities/room.jpg";
export const Page = ({ title, text, children }) => <main className="page-motion"><header className="page-heading enter"><Img src={pageHero(title)} alt={`${title} at Kunj`} className="page-heading-image"/><div className="page-heading-copy"><p className="eyebrow">A PLACE THAT FEELS LIKE HOME</p><h1>{title}</h1><p>{text}</p><div className="heading-rule"/></div></header>{children}</main>;
