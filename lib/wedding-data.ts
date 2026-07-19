export const wedding = {
  groom: "Chathuranga",
  bride: "Dilukshi",
  weddingDateISO: "2026-12-20T10:00:00+05:30",
  dateLabel: "Saturday, 20 December 2026",
  timeLabel: "10:00 AM",
  venueName: "Royal Garden Wedding Hall",
  venueAddress: "Colombo, Sri Lanka",
  mapEmbedSrc:
    "https://www.google.com/maps?q=Colombo,Sri+Lanka&output=embed",
  mapLinkHref: "https://maps.google.com/?q=Colombo,Sri+Lanka",
} as const;

export const galleryImages = [
  "DSC_9232.jpg.jpeg",
  "DSC_9249.jpg.jpeg",
  "DSC_9304.jpg.jpeg",
  "DSC_9659.jpg.jpeg",
  
  "DSC_9320.jpg.jpeg",
  "DSC_9343 nw.jpg.jpeg",
  
  "DSC_9618.jpg.jpeg",
  "DSC_9626.jpg.jpeg",
  
  
  "DSC_9672.jpg.jpeg",
].map((filename) => `/image/${filename}`);
