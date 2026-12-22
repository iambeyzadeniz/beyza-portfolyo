// Sitedeki bütün yazılar burada, Türkçe ve İngilizce yan yana. Bilgi değiştirmek için yalnız bu dosyayı düzenle.

export type Lang = "tr" | "en";
export type IconName = "home" | "sofa" | "pot" | "screen" | "book" | "cube" | "mail" | "linkedin" | "github";

export type Entry = { title: string; subtitle?: string; meta?: string; text?: string; points?: string[]; href?: string };
export type RoomContent = {
  id: string;
  icon: IconName;
  place: string;
  heading: string;
  text: string;
  facts?: { label: string; value: string }[];
  tags?: { label: string; items: string[] }[];
  entries?: Entry[];
  links?: { icon: IconName; label: string; value: string; href: string }[];
};
export type Content = {
  title: string;
  description: string;
  role: string;
  intro: string[];
  enter: string;
  home: string;
  back: string;
  rooms: RoomContent[];
  a11y: { rooms: string; language: string };
};

export const name = "Beyza Deniz Arıkan";

const links = (email: string): RoomContent["links"] => [
  { icon: "mail", label: email, value: "denizbeyzatr@gmail.com", href: "mailto:denizbeyzatr@gmail.com" },
  { icon: "linkedin", label: "LinkedIn", value: "in/beyzadeniz", href: "https://linkedin.com/in/beyzadeniz" },
  { icon: "github", label: "GitHub", value: "iambeyzadeniz", href: "https://github.com/iambeyzadeniz" },
];

const tr: Content = {
  title: "Beyza Deniz Arıkan, Frontend Developer",
  description: "React, TypeScript ve Next.js ile çalışan frontend developer. Deneyim, yetenekler ve projeler altı odalı bir 3D evde.",
  role: "Frontend Developer, Ankara",
  intro: [
    "3,5 yılı aşkın süredir React, TypeScript ve Next.js ile web uygulamaları geliştiriyorum. Şu an TRMIX'te, Millî Eğitim Bakanlığı'nın eğitim platformu EBA'nın arayüzünde çalışıyorum.",
    "Burası da benim evim. Salonda beni tanır, çalışma odasında nerelerde çalıştığımı görür, atölyede yaptıklarıma bakarsın. Terasa çıktığında bana yazabilirsin.",
  ],
  enter: "İçeri gir",
  home: "Giriş",
  back: "Evin önüne dön",
  a11y: { rooms: "Odalar", language: "Dil" },
  rooms: [
    {
      id: "about",
      icon: "sofa",
      place: "Zemin kat, salon",
      heading: "Hakkımda",
      text: "Bilgisayar mühendisiyim. Büyüdükçe dağılmayan, bakımı kolay arayüzler kurmayı seviyorum. Rol bazlı ekranlar, izinle korunan sayfalar, REST API entegrasyonu ve dosya işleme en çok çalıştığım konular. Bir yandan da C# ve .NET ile backend öğreniyorum.",
      facts: [
        { label: "Şu an", value: "TRMIX, EBA projesi" },
        { label: "Deneyim", value: "3,5+ yıl" },
        { label: "Şehir", value: "Ankara" },
        { label: "Öğreniyorum", value: "C# ve .NET" },
      ],
    },
    {
      id: "skills",
      icon: "pot",
      place: "Zemin kat, mutfak",
      heading: "Yetenekler",
      text: "Her gün kullandıklarım tezgâhta, yeni öğrendiklerim ocakta.",
      tags: [
        { label: "Temel malzemeler", items: ["React", "Next.js", "React Native", "TypeScript", "JavaScript", "HTML", "CSS"] },
        { label: "Arayüz ve durum", items: ["Tailwind CSS", "Material UI", "Redux Toolkit", "Context API", "React Router", "i18next"] },
        { label: "Veri ve dosya", items: ["REST API", "Axios", "React PDF", "jsPDF", "Mammoth", "Fabric.js"] },
        { label: "Ekip araçları", items: ["Git", "GitHub", "Jira"] },
        { label: "Ocakta, öğreniyorum", items: ["C#", ".NET"] },
      ],
    },
    {
      id: "experience",
      icon: "screen",
      place: "Birinci kat, çalışma odası",
      heading: "Deneyim",
      text: "2022'den beri üç ekipte, hep arayüz tarafındayım.",
      entries: [
        {
          title: "TRMIX",
          subtitle: "Frontend Developer, EBA projesi",
          meta: "Eylül 2025 – bugün",
          points: [
            "Büyük ölçekli eğitim platformu EBA'nın geliştirilmesine katkı sağlıyorum.",
            "7 kullanıcı rolü için rol bazlı yönlendirme ve izin kontrollü arayüz geliştiriyorum.",
            "Ortak bileşen ve hook'larla tekrar eden API isteklerini azaltıyorum.",
            "React PDF, jsPDF, Mammoth ve Fabric.js ile dosya işliyorum.",
            "Rota bazlı kod bölme, lazy loading ve TR/EN dil desteği üzerinde çalışıyorum.",
          ],
        },
        {
          title: "Tor Holding",
          subtitle: "Frontend Developer",
          meta: "Şubat – Aralık 2024",
          points: [
            "Next.js ile her ekrana uyumlu web siteleri geliştirdim.",
            "Figma tasarımlarını canlıya hazır arayüzlere dönüştürdüm.",
            "Backend ekipleriyle REST API entegrasyonu yaptım, form akışları kurdum.",
          ],
        },
        {
          title: "FVS Technology",
          subtitle: "Junior Web Developer",
          meta: "Ağustos 2022 – Şubat 2024",
          points: [
            "React ile web uygulaması geliştirmeye katkı sağladım.",
            "Otomasyon ve QR menü projeleri için arayüz bileşenleri yazdım.",
            "REST API entegrasyonlarına destek verdim, farklı cihazlara uyumlu düzenler hazırladım.",
          ],
        },
      ],
    },
    {
      id: "education",
      icon: "book",
      place: "Birinci kat, kitaplık",
      heading: "Eğitim",
      text: "Okul bitti, raflar dolmaya devam ediyor.",
      entries: [
        {
          title: "MY Academy",
          subtitle: ".NET Full Stack Bootcamp",
          meta: "Haziran 2026 – bugün",
          text: "C#, ASP.NET Core (MVC, Web API), EF Core, MSSQL ve MongoDB ile uygulamalı projeler.",
        },
        { title: "Selçuk Üniversitesi", subtitle: "Bilgisayar Mühendisliği, lisans", meta: "2018 – 2022" },
      ],
    },
    {
      id: "projects",
      icon: "cube",
      place: "Çatı katı, atölye",
      heading: "Projeler",
      text: "Tezgâhtan geçen işlerden birkaçı.",
      entries: [
        { title: "EBA", subtitle: "Eğitim platformu", meta: "React, TypeScript", text: "7 farklı kullanıcı rolüne hizmet veren platformun web arayüzü." },
        { title: "Otomasyon ve QR menü", subtitle: "FVS Technology", meta: "React", text: "Farklı cihazlara uyumlu arayüz bileşenleri." },
        { title: "Bu ev", subtitle: "3D portfolyo", meta: "React, Three.js", text: "Hazır model yok, bütün eşyalar kodla çizildi." },
        { title: "Bootcamp projeleri", subtitle: "GitHub'da", meta: "C#, .NET", text: "MY Academy boyunca geliştirdiğim uygulamalar.", href: "https://github.com/iambeyzadeniz?tab=repositories" },
      ],
    },
    {
      id: "contact",
      icon: "mail",
      place: "Çatı katı, teras",
      heading: "İletişim",
      text: "Evin tamamını gezdin. Bir projen, bir sorun ya da sadece bir selamın varsa posta kutum açık.",
      links: links("E-posta"),
    },
  ],
};

const en: Content = {
  title: "Beyza Deniz Arıkan, Frontend Developer",
  description: "Frontend developer working with React, TypeScript and Next.js. Experience, skills and projects inside a six-room 3D house.",
  role: "Frontend Developer, Ankara",
  intro: [
    "I've been building web applications with React, TypeScript and Next.js for more than 3.5 years. I currently work at TRMIX on the interface of EBA, the education platform of Türkiye's Ministry of National Education.",
    "This is my house. Get to know me in the living room, see where I've worked in the study, and look at what I've made in the workshop. Once you reach the terrace, you can write to me.",
  ],
  enter: "Come on in",
  home: "Entrance",
  back: "Back to the front door",
  a11y: { rooms: "Rooms", language: "Language" },
  rooms: [
    {
      id: "about",
      icon: "sofa",
      place: "Ground floor, living room",
      heading: "About me",
      text: "I'm a computer engineer. I like building interfaces that stay tidy and easy to maintain as they grow. Most of my work is role-based screens, permission-controlled pages, REST API integration and file handling. I'm also learning back-end development with C# and .NET.",
      facts: [
        { label: "Now", value: "TRMIX, EBA project" },
        { label: "Experience", value: "3.5+ years" },
        { label: "City", value: "Ankara" },
        { label: "Learning", value: "C# and .NET" },
      ],
    },
    {
      id: "skills",
      icon: "pot",
      place: "Ground floor, kitchen",
      heading: "Skills",
      text: "What I use every day is on the counter. What I'm learning is on the stove.",
      tags: [
        { label: "Staples", items: ["React", "Next.js", "React Native", "TypeScript", "JavaScript", "HTML", "CSS"] },
        { label: "Interface and state", items: ["Tailwind CSS", "Material UI", "Redux Toolkit", "Context API", "React Router", "i18next"] },
        { label: "Data and files", items: ["REST API", "Axios", "React PDF", "jsPDF", "Mammoth", "Fabric.js"] },
        { label: "Team tools", items: ["Git", "GitHub", "Jira"] },
        { label: "On the stove, learning", items: ["C#", ".NET"] },
      ],
    },
    {
      id: "experience",
      icon: "screen",
      place: "First floor, study",
      heading: "Experience",
      text: "Three teams since 2022, always on the interface side.",
      entries: [
        {
          title: "TRMIX",
          subtitle: "Frontend Developer, EBA project",
          meta: "Sep 2025 – present",
          points: [
            "Contribute to EBA, a large-scale education platform.",
            "Build role-based routing and permission-controlled UI for 7 user roles.",
            "Reduce duplicate API requests with reusable components and shared hooks.",
            "Implement file processing with React PDF, jsPDF, Mammoth and Fabric.js.",
            "Work on route-based code splitting, lazy loading and TR/EN language support.",
          ],
        },
        {
          title: "Tor Holding",
          subtitle: "Frontend Developer",
          meta: "Feb – Dec 2024",
          points: [
            "Developed responsive websites with Next.js.",
            "Turned Figma designs into production-ready interfaces.",
            "Integrated REST APIs with back-end teams and built form-based workflows.",
          ],
        },
        {
          title: "FVS Technology",
          subtitle: "Junior Web Developer",
          meta: "Aug 2022 – Feb 2024",
          points: [
            "Contributed to web application development with React.",
            "Built UI components for automation and QR menu projects.",
            "Supported REST API integrations and developed layouts for multiple devices.",
          ],
        },
      ],
    },
    {
      id: "education",
      icon: "book",
      place: "First floor, library",
      heading: "Education",
      text: "School is done, the shelves keep filling up.",
      entries: [
        {
          title: "MY Academy",
          subtitle: ".NET Full Stack Bootcamp",
          meta: "Jun 2026 – present",
          text: "Hands-on projects with C#, ASP.NET Core (MVC, Web API), EF Core, MSSQL and MongoDB.",
        },
        { title: "Selçuk University", subtitle: "BSc in Computer Engineering", meta: "2018 – 2022" },
      ],
    },
    {
      id: "projects",
      icon: "cube",
      place: "Top floor, workshop",
      heading: "Projects",
      text: "A few things that crossed the workbench.",
      entries: [
        { title: "EBA", subtitle: "Education platform", meta: "React, TypeScript", text: "Web interface of a platform serving 7 different user roles." },
        { title: "Automation and QR menu", subtitle: "FVS Technology", meta: "React", text: "Interface components that adapt to different devices." },
        { title: "This house", subtitle: "3D portfolio", meta: "React, Three.js", text: "No ready-made models. Every object is drawn in code." },
        { title: "Bootcamp projects", subtitle: "On GitHub", meta: "C#, .NET", text: "Applications I built during MY Academy.", href: "https://github.com/iambeyzadeniz?tab=repositories" },
      ],
    },
    {
      id: "contact",
      icon: "mail",
      place: "Top floor, terrace",
      heading: "Contact",
      text: "You've seen the whole house. If you have a project, a question or just want to say hi, my mailbox is open.",
      links: links("Email"),
    },
  ],
};

export const content: Record<Lang, Content> = { tr, en };
