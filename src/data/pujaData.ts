export const CONTACT = {
  name: 'पंडित बालकृष्ण शास्त्री',
  englishName: 'Pandit Balkrishna Shastri',
  subtitle: 'माँ बगलामुखी पूजा एवं अनुष्ठान',
  phoneDisplay: '99260 48964',
  phoneHref: 'tel:+919926048964',
  whatsappNumber: '919926048964',
} as const;

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  maaDarshan: '/assets/aistudio/images__3__8822af43.jpg',
  heroHavan: '/src/assets/images/hero_baglamukhi_havan_1796634522916.jpg',
  templeSanctum: '/assets/aistudio/WhatsApp-Image-2025-12-15-at-5.24.28-PM-1_cdf107ee.jpeg',
  brassAarti: '/src/assets/images/sacred_brass_aarti_1796634526027.jpg',
  pujaKalash: '/src/assets/images/vedic_puja_kalash_1796634528278.jpg',
  mangalDosh: '/src/assets/images/regenerated_image_1796647717173.png',
  navagrahaMandala: '/src/assets/images/navagraha_havan_mandala_1796634528385.jpg',
  shatruBadha: '/assets/aistudio/images__4__bf1de4eb.jpg',
  rajneetikVijay: '/assets/aistudio/images__5__0dc2953a.jpg',
  pitraDosh: '/assets/aistudio/images__6__038b1d78.jpg',
  lakshmiPrapti: '/assets/aistudio/images__7__557b677c.jpg',
  grihaShanti: '/assets/aistudio/images__8__e9acce70.jpg',
  mahamrityunjay: '/assets/aistudio/images__9__3dbcc7cf.jpg',
} as const;

export const HERO_LIVE_VIDEO =
  '/assets/aistudio/WhatsApp_Video_2026-12-07_at_2.07.34_PM__2__78f79a52.mp4';

export type PujaCategory = 'all' | 'baglamukhi' | 'special' | 'dosh';

export const PUJA_CATEGORIES: {id: PujaCategory; label: string}[] = [
  {id: 'all', label: 'सभी सेवाएं'},
  {id: 'baglamukhi', label: 'बगलामुखी एवं विजय'},
  {id: 'special', label: 'विशेष अनुष्ठान'},
  {id: 'dosh', label: 'दोष शांति पूजा'},
];

export interface PujaService {
  id: string;
  index: string;
  title: string;
  kicker: string;
  category: Exclude<PujaCategory, 'all'>;
  description: string;
  image?: string;
  imageAlt: string;
  imagePosition?: string;
  featured?: boolean;
}

export const PUJA_SERVICES: PujaService[] = [
  {
    id: 'baglamukhi-havan',
    index: '01',
    title: 'माँ बगलामुखी हवन',
    kicker: 'प्रमुख अनुष्ठान',
    category: 'baglamukhi',
    description: 'माँ बगलामुखी हवन एवं विशेष वैदिक पूजा की संपूर्ण विधि और जानकारी के लिए संपर्क करें।',
    image: IMAGES.heroHavan,
    imageAlt: 'प्राचीन मंदिर में माँ बगलामुखी वैदिक हवन अनुष्ठान',
    imagePosition: 'object-[68%_center]',
    featured: true,
  },
  {
    id: 'baglamukhi-anushthan',
    index: '02',
    title: 'बगलामुखी अनुष्ठान',
    kicker: 'विशेष साधना',
    category: 'baglamukhi',
    description: 'विशेष अनुष्ठान की जानकारी एवं बुकिंग के लिए संपर्क करें।',
    image: IMAGES.templeSanctum,
    imageAlt: 'पीले गेंदे के फूलों से सजा माँ बगलामुखी मंदिर परिसर',
  },
  {
    id: 'kaal-sarp-dosh',
    index: '03',
    title: 'काल सर्प दोष पूजा',
    kicker: 'दोष शांति पूजा',
    category: 'dosh',
    description: 'काल सर्प दोष शांति पूजा संबंधी जानकारी एवं मार्गदर्शन प्राप्त करें।',
    image: IMAGES.brassAarti,
    imageAlt: 'मंदिर में प्रज्वलित पवित्र पीतल का आरती दीपक',
  },
  {
    id: 'mangal-dosh',
    index: '04',
    title: 'मंगल दोष पूजा',
    kicker: 'दोष शांति पूजा',
    category: 'dosh',
    description: 'मंगल दोष शांति पूजा की विधि एवं बुकिंग के लिए संपर्क करें।',
    image: IMAGES.mangalDosh,
    imageAlt: 'मंगल दोष शांति पूजा',
  },
  {
    id: 'navagraha-shanti',
    index: '05',
    title: 'नवग्रह शांति पूजा',
    kicker: 'ग्रह शांति पूजा',
    category: 'dosh',
    description: 'नवग्रह शांति पूजा, हवन एवं वैदिक विधि के लिए संपर्क करें।',
    image: IMAGES.navagrahaMandala,
    imageAlt: 'हल्दी, अक्षत और दीपकों से सजा नवग्रह शांति मंडल',
  },
  {
    id: 'shatru-badha-nivaran',
    index: '06',
    title: 'शत्रु बाधा निवारण पूजा',
    kicker: 'माँ पीताम्बरा साधना',
    category: 'baglamukhi',
    description:
      'शत्रु बाधा, विरोधियों के शमन एवं मानसिक शांति के लिए विशेष माँ बगलामुखी पूजा व हवन अनुष्ठान।',
    image: IMAGES.shatruBadha,
    imageAlt: 'पीले वस्त्रों में पंडितों द्वारा शत्रु बाधा निवारण माँ बगलामुखी हवन',
  },
  {
    id: 'rajneetik-vijay-anushthan',
    index: '07',
    title: 'राजनीतिक विजय अनुष्ठान',
    kicker: 'विजय अनुष्ठान · Political Victory Ritual',
    category: 'baglamukhi',
    description:
      'चुनाव, पद-प्रतिष्ठा, नेतृत्व सफलता एवं राजनीतिक विजय के लिए विशेष वैदिक पीताम्बरा अनुष्ठान।',
    image: IMAGES.rajneetikVijay,
    imageAlt: 'राजनीति विजय माँ बगलामुखी विशेष पूजा एवं हवन',
  },
  {
    id: 'mahamrityunjay-anushthan',
    index: '08',
    title: 'महामृत्युंजय अनुष्ठान',
    kicker: 'आरोग्य एवं रक्षा',
    category: 'special',
    description:
      'उत्तम स्वास्थ्य, दीर्घायु, रोग निवारण एवं संकटों से रक्षा हेतु वैदिक महामृत्युंजय मंत्र जाप व हवन।',
    image: IMAGES.mahamrityunjay,
    imageAlt: 'भगवान शिव और पुष्पों से सुसज्जित शिवलिंग — महामृत्युंजय अनुष्ठान',
    imagePosition: 'object-center',
  },
  {
    id: 'pitra-dosh-puja',
    index: '09',
    title: 'पितृ दोष पूजा',
    kicker: 'दोष शांति पूजा',
    category: 'dosh',
    description:
      'पितरों की शांति, पारिवारिक सुख-समृद्धि एवं पितृ दोष निवारण के लिए शास्त्रोक्त वैदिक पूजा।',
    image: IMAGES.pitraDosh,
    imageAlt: 'केले के पत्ते पर पिंडदान, पुष्प और दीपक के साथ पितृ दोष पूजा',
  },
  {
    id: 'lakshmi-prapti-anushthan',
    index: '10',
    title: 'लक्ष्मी प्राप्ति अनुष्ठान',
    kicker: 'धन एवं समृद्धि',
    category: 'special',
    description:
      'धन-धान्य, व्यापार वृद्धि, आर्थिक स्थिरता एवं समृद्धि के लिए विशेष श्री लक्ष्मी प्राप्ति अनुष्ठान।',
    image: IMAGES.lakshmiPrapti,
    imageAlt: 'माँ लक्ष्मी पूजन एवं श्री लक्ष्मी प्राप्ति अनुष्ठान',
  },
  {
    id: 'griha-shanti',
    index: '11',
    title: 'गृह शांति पूजा',
    kicker: 'वैदिक कर्मकांड',
    category: 'special',
    description:
      'गृह शांति, वास्तु पूजन एवं अन्य समस्त वैदिक पूजा-पाठ और धार्मिक कर्मकांड के लिए संपर्क करें।',
    image: IMAGES.grihaShanti,
    imageAlt: 'लाल वस्त्र पर अक्षत स्वस्तिक, कलश और पूजन वेदी के साथ गृह शांति पूजा',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'pitambara-yellow-shringar',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.48.35_PM__1__33a04d3d.jpeg',
    alt: 'पीले पीताम्बरा वस्त्रों में माँ बगलामुखी गर्भगृह दर्शन',
    caption: 'पीताम्बरा पीत वस्त्र महाशृंगार दर्शन',
    objectPosition: 'object-center',
  },
  {
    id: 'panditji-havan-kund-60',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.48.36_PM__1__5aecdfb9.jpeg',
    alt: 'यज्ञशाला में हवन कुंड के समक्ष बैठे पंडित बालकृष्ण शास्त्री',
    caption: 'यज्ञशाला में पंडित बालकृष्ण शास्त्री',
    objectPosition: 'object-center',
  },
  {
    id: 'maa-swarna-shringar',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.48.42_PM__1__649d34a7.jpeg',
    alt: 'माँ बगलामुखी स्वर्ण मुकुट एवं गुलाबी चुनरी शृंगार दर्शन',
    caption: 'माँ बगलामुखी स्वर्ण शृंगार दर्शन',
    objectPosition: 'object-top',
  },
  {
    id: 'yajman-havan-anushthan',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.48.41_PM_6f3c80a2.jpeg',
    alt: 'यजमान परिवार के साथ हवन अनुष्ठान करते पंडित बालकृष्ण शास्त्री',
    caption: 'यजमानों के साथ पावन हवन अनुष्ठान',
    objectPosition: 'object-center',
  },
  {
    id: 'navratri-jaware-darshan',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.48.36_PM_0f5bb17e.jpeg',
    alt: 'नवरात्र जवारे एवं मोरपंख सहित माँ बगलामुखी गर्भगृह दर्शन',
    caption: 'नवरात्र जवारे एवं माँ पीताम्बरा दर्शन',
    objectPosition: 'object-center',
  },
  {
    id: 'navratri-havan-poster',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.48.44_PM_740bb83e.jpeg',
    alt: 'शारदीय नवरात्र विशेष बगलामुखी हवन — पंडित बालकृष्ण शास्त्री, उज्जैन',
    caption: 'शारदीय नवरात्र विशेष बगलामुखी हवन',
    objectPosition: 'object-top',
  },
];

export interface GalleryVideo {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  description: string;
}

export const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: 'shivling-puja-video',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_2.26.29_PM__1__83bda41f.mp4',
    title: 'वैदिक संकल्प एवं शिवलिंग पूजन',
    subtitle: 'पूजा वीडियो · मंत्रोच्चार',
    description: 'पंडित बालकृष्ण शास्त्री द्वारा श्रद्धालुओं के साथ शास्त्रोक्त वैदिक मंत्रोच्चार एवं संकल्प पूजन।',
  },
  {
    id: 'baglamukhi-havan-video',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_2.07.34_PM__2__78f79a52.mp4',
    title: 'माँ बगलामुखी विशेष हवन एवं आहुति',
    subtitle: 'हवन वीडियो · अनुष्ठान झलक',
    description: 'विशेष हवन सामग्री और वैदिक मंत्रों के साथ हवन कुंड में संपन्न होता पावन अनुष्ठान।',
  },
  {
    id: 'havan-purnahuti-video',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_2.07.34_PM__1__27e1ab94.mp4',
    title: 'हवन पूर्णाहुति एवं श्रीफल अर्पण',
    subtitle: 'पूर्णाहुति वीडियो · हवन अनुष्ठान',
    description: 'हवन अनुष्ठान की संपन्नता पर वैदिक मंत्रोच्चार के साथ श्रीफल पूर्णाहुति अर्पण।',
  },
  {
    id: 'samuhik-yagya-video',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_2.07.34_PM_d2a3438e.mp4',
    title: 'सामूहिक वैदिक यज्ञ एवं मंत्र आहुति',
    subtitle: 'यज्ञ वीडियो · मंदिर प्रांगण',
    description: 'मंदिर यज्ञशाला में विद्वान ब्राह्मणों एवं यजमानों द्वारा पावन अग्नि में मंत्र आहुति।',
  },
  {
    id: 'parivar-havan-ahuti-video',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-07_at_4.48.40_PM_af217126.mp4',
    title: 'परिवार सहित विशेष हवन एवं आहुति',
    subtitle: 'हवन वीडियो · यज्ञशाला दर्शन',
    description: 'श्रद्धालु परिवार द्वारा वैदिक मंत्रोच्चार एवं श्रद्धा के साथ हवन कुंड में आहुति।',
  },
];

export const BEEJ_MANTRA = 'ॐ ह्लीं बगलामुखी देव्यै ह्लीं ॐ नमः।';
