export type SupportedLocale = 'en' | 'fr' | 'pt' | 'ar';

export interface LocaleDictionary {
  code: SupportedLocale;
  label: string;
  dir: 'ltr' | 'rtl';
  nav: {
    home: string;
    properties: string;
    about: string;
    blog: string;
    faqs: string;
    contact: string;
    admin: string;
    bookViewing: string;
  };
  hero: {
    badge: string;
    titleLead: string;
    titleAccent: string;
    cityLabel: string;
    cityPlaceholder: string;
    bedroomsLabel: string;
    searchBtn: string;
    featuredLabel: string;
  };
  contact: {
    heading: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    messageLabel: string;
    attachmentLabel: string;
    consentLabel: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successReset: string;
  };
  consent: {
    title: string;
    body: string;
    accept: string;
    decline: string;
  };
}

export const LOCALES: Record<SupportedLocale, LocaleDictionary> = {
  en: {
    code: 'en',
    label: 'EN',
    dir: 'ltr',
    nav: {
      home: 'Home',
      properties: 'Properties',
      about: 'About Us',
      blog: 'Blog',
      faqs: 'FAQs',
      contact: 'Contact',
      admin: 'CMS & Register',
      bookViewing: 'Submit Enquiry',
    },
    hero: {
      badge: 'Multi-Country Real Estate & Content Platform',
      titleLead: 'Find Your Nest.',
      titleAccent: 'With Effortless Ease.',
      cityLabel: 'City',
      cityPlaceholder: 'e.g. Nairobi, Abidjan',
      bedroomsLabel: 'Bedrooms',
      searchBtn: 'Search',
      featuredLabel: 'Featured Listing',
    },
    contact: {
      heading: 'Get in Touch',
      subtitle: 'Submit a validated property or distributor enquiry. Attachments are checked for MIME type and size, and duplicate submissions are flagged automatically.',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone Number',
      messageLabel: 'Enquiry Details',
      attachmentLabel: 'Supporting Document (PDF, PNG, JPEG up to 5 MB)',
      consentLabel: 'I consent to secure processing of my personal data for this enquiry.',
      submitBtn: 'Submit Enquiry',
      submittingBtn: 'Validating & Sending...',
      successTitle: 'Enquiry Logged Successfully',
      successReset: 'Submit Another Message',
    },
    consent: {
      title: 'Analytics & Consent Mode v2',
      body: 'We use GA4 and Tag Manager with Google Consent Mode v2 (denied by default) to measure site migration health.',
      accept: 'Accept Analytics',
      decline: 'Essential Only',
    },
  },
  fr: {
    code: 'fr',
    label: 'FR',
    dir: 'ltr',
    nav: {
      home: 'Accueil',
      properties: 'Propriétés',
      about: 'À propos',
      blog: 'Blog',
      faqs: 'FAQ',
      contact: 'Contact',
      admin: 'CMS & Registre',
      bookViewing: 'Envoyer une demande',
    },
    hero: {
      badge: 'Plateforme Immobilière Multi-Pays',
      titleLead: 'Trouvez Votre Bien.',
      titleAccent: 'En Toute Simplicité.',
      cityLabel: 'Ville',
      cityPlaceholder: 'ex. Abidjan, Nairobi',
      bedroomsLabel: 'Chambres',
      searchBtn: 'Rechercher',
      featuredLabel: 'Annonce Vedette',
    },
    contact: {
      heading: 'Contactez-Nous',
      subtitle: 'Envoyez une demande validée. Les pièces jointes sont vérifiées et les doublons détectés automatiquement.',
      nameLabel: 'Nom Complet',
      emailLabel: 'Adresse E-mail',
      phoneLabel: 'Téléphone',
      messageLabel: 'Détails de la demande',
      attachmentLabel: 'Document justificatif (PDF, PNG, JPEG max 5 Mo)',
      consentLabel: 'J’accepte le traitement sécurisé de mes données personnelles.',
      submitBtn: 'Envoyer la demande',
      submittingBtn: 'Validation en cours...',
      successTitle: 'Demande Enregistrée',
      successReset: 'Envoyer un autre message',
    },
    consent: {
      title: 'Mesure d’audience & Consent Mode v2',
      body: 'Nous utilisons GA4 avec Consent Mode v2 (refusé par défaut) pour suivre la performance de migration.',
      accept: 'Accepter',
      decline: 'Essentiel uniquement',
    },
  },
  pt: {
    code: 'pt',
    label: 'PT',
    dir: 'ltr',
    nav: {
      home: 'Início',
      properties: 'Imóveis',
      about: 'Sobre Nós',
      blog: 'Blog',
      faqs: 'Perguntas',
      contact: 'Contato',
      admin: 'CMS & Registro',
      bookViewing: 'Enviar Consulta',
    },
    hero: {
      badge: 'Plataforma Imobiliária Multi-Países',
      titleLead: 'Encontre Seu Imóvel.',
      titleAccent: 'Com Total Facilidade.',
      cityLabel: 'Cidade',
      cityPlaceholder: 'ex. Maputo, Luanda',
      bedroomsLabel: 'Quartos',
      searchBtn: 'Pesquisar',
      featuredLabel: 'Destaque',
    },
    contact: {
      heading: 'Fale Conosco',
      subtitle: 'Envie uma solicitação validada. Anexos passam por verificação de tipo e duplicidades são bloqueadas.',
      nameLabel: 'Nome Completo',
      emailLabel: 'E-mail',
      phoneLabel: 'Telefone',
      messageLabel: 'Detalhes da solicitação',
      attachmentLabel: 'Documento de apoio (PDF, PNG, JPEG até 5 MB)',
      consentLabel: 'Concordo com o tratamento seguro dos meus dados pessoais.',
      submitBtn: 'Enviar Solicitação',
      submittingBtn: 'Validando e enviando...',
      successTitle: 'Solicitação Registrada',
      successReset: 'Enviar outra mensagem',
    },
    consent: {
      title: 'Analytics & Consent Mode v2',
      body: 'Usamos GA4 com Consent Mode v2 (negado por padrão) para monitorar a migração de SEO.',
      accept: 'Aceitar',
      decline: 'Apenas Essenciais',
    },
  },
  ar: {
    code: 'ar',
    label: 'العربية',
    dir: 'rtl',
    nav: {
      home: 'الرئيسية',
      properties: 'العقارات',
      about: 'من نحن',
      blog: 'المدونة',
      faqs: 'الأسئلة الشائعة',
      contact: 'اتصل بنا',
      admin: 'إدارة المحتوى',
      bookViewing: 'إرسال طلب',
    },
    hero: {
      badge: 'منصة عقارية متعددة الدول واللغات',
      titleLead: 'اكتشف منزلك المثالي.',
      titleAccent: 'بكل سهولة وموثوقية.',
      cityLabel: 'المدينة',
      cityPlaceholder: 'مثال: دبي، نيروبي',
      bedroomsLabel: 'غرف النوم',
      searchBtn: 'بحث',
      featuredLabel: 'عقار مميز',
    },
    contact: {
      heading: 'تواصل معنا',
      subtitle: 'أرسل استفسارك بأمان مع التحقق من الملفات ومنع الطلبات المكررة تلقائياً.',
      nameLabel: 'الاسم الكامل',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'رقم الهاتف',
      messageLabel: 'تفاصيل الطلب',
      attachmentLabel: 'مستند داعم (PDF أو PNG أو JPEG بحد أقصى 5 ميجابايت)',
      consentLabel: 'أوافق على معالجة بياناتي الشخصية بأمان لهذا الطلب.',
      submitBtn: 'إرسال الطلب',
      submittingBtn: 'جارٍ التحقق والإرسال...',
      successTitle: 'تم تسجيل الطلب بنجاح',
      successReset: 'إرسال رسالة أخرى',
    },
    consent: {
      title: 'التحليلات ووضع الموافقة v2',
      body: 'نستخدم GA4 مع وضع الموافقة v2 (مرفوض افتراضياً) لقياس جودة الترحيل.',
      accept: 'موافق',
      decline: 'الأساسية فقط',
    },
  },
};
