import { hideFilecoin } from "../featureFlags";

export const disclaimerText = "Turby NFT by Lighthouse is live, Mint Now !";

export const LandingPageData = {
  HeroSection: {
    title: "Store Your Data <br/> Securely & Reliably",
    subTitle:
      "Lighthouse offers decentralized storage powered by IPFS. Secure, scalable, and ideal for individuals, developers, and enterprises.",
    imageCard: {
      eyebrow: "Network Live",
    },
  },
  KeyFeatures: [
    {
      icon: "/featureIcon/feature_6.png",
      width: "6rem",
      title: "Long-term Storage to preserve your data",
      subTitle: hideFilecoin
        ? `Embrace long-term storage with IPFS and decentralized networks like Walrus.`
        : `Embrace long-term storage with IPFS and decentralized networks like Filecoin and Walrus.`,
    },
    {
      icon: "/featureIcon/feature_5.png",
      width: "8rem",

      title: "Decentralized Storage Solutions for Your Files",
      subTitle: hideFilecoin
        ? `Harness the power of IPFS to securely store your files on decentralized networks like Walrus.`
        : `Harness the power of IPFS to securely store your files on decentralized networks like Filecoin and Walrus.`,
    },
    {
      icon: "/featureIcon/feature_1.png",
      width: "6rem",

      title: "Encryption & Access control functionality",
      subTitle:
        "Keep your data safe and with token gated access on a public network.",
    },
    {
      icon: "/featureIcon/feature_4.png",
      width: "8rem",

      title: "Dedicated IPFS gateways for fast retrievals",
      subTitle:
        "Experience lightning-fast retrievals with our dedicated IPFS Gateways.",
    },
    {
      icon: "/featureIcon/feature_3.png",
      width: "6rem",

      title: "Decentralized image resizing",
      subTitle:
        "Save bandwidth, optimize with blockchain-powered solutions seamlessly  without sacrificing image quality.",
    },
    {
      icon: "/featureIcon/feature_2.png",
      width: "6rem",

      title: "High-Speed IPFS Video Gateway",
      subTitle:
        "Enjoy 4k video streaming at lightning speed with our decentralized storage and dedicated IPFS gateway.",
    },
  ],

  clientsLogo: [
    {
      icon: "https://gateway.lighthouse.storage/ipfs/QmNiJJTjDs7r4KEbGo6JyxbS3WPR4LY1dgQL5oB1YVMiM1",
      link: "",
    },
    {
      icon: "https://gateway.lighthouse.storage/ipfs/QmNwGq4kLHHrdCvW2EPH4e3nXvadHGpAnkjLA5ZoGUWB8R",
      link: "",
    },

    {
      icon: "https://gateway.lighthouse.storage/ipfs/Qmf3QKQasp4U1FcafBk5rzt4craEjAjZXfpsYR6joBFCA4",
      link: "",
    },
    {
      icon: "/client/mask.svg",
      link: "",
    },
    {
      icon: "/client/filemarket.svg",
      link: "",
    },
    {
      icon: "/client/filecoin.svg",
      link: "",
    },
    {
      icon: "/client/silence.svg",
      link: "",
    },
    {
      icon: "/client/nft_storage.svg",
      link: "",
    },
    {
      icon: "/client/Aethir.svg",
      link: "",
    },
    {
      icon: "/client/singularity.svg",
      link: "",
    },
    {
      icon: "/client/dimante.svg",
      link: "",
    },
  ],
  lighthouseSuit: [
    {
      title: "WEB APPLICATION",
      subTitle: "Secure and Simplify Your File Storage and Sharing",
      description: hideFilecoin
        ? "Log in to our web application and access your files with ease. Our app provides a user-friendly interface to store, retrieve, and share files on popular decentralized storage networks: IPFS and Walrus."
        : "Log in to our web application and access your files with ease. Our app provides a user-friendly interface to store, retrieve, and share files on popular decentralized storage networks: IPFS, Filecoin, and Walrus.",
      icon: "/suitsIcon/web_app.png",
      link: "https://files.lighthouse.storage/",
      buttonText: "Open App",
      featureCard: [
        {
          title: "Seamless Access",
          subTitle:
            "Easily login via your favourite social login or wallets supported across multiple networks",
        },
        {
          title: "Advanced Sharing Capabilities",
          subTitle:
            "Share files through a public link, or keep them encrypted and gate access behind token and NFT ownership",
        },
        {
          title: "Diverse Payment Options",
          subTitle:
            "Pay via credit card, debit card or popular tokens onchain via flexible monthly and annual plans",
        },
      ],
    },
    {
      title: "SDK & CLI",
      subTitle:
        "Integrate Lighthouse into your project with our popular development tools",
      description:
        "Developers can easily integrate our SDK & CLI into their application pipeline in language of their choice",
      icon: "/suitsIcon/sdk_cli.png",
      link: "https://docs.lighthouse.storage/",
      buttonText: "Explore documentation",
      featureCard: [
        {
          title: "Lighthouse SDK",
          subTitle:
            "A developer-friendly toolkit that offers libraries, APIs, and extensive documentation to seamlessly integrate Lighthouse",
        },
        {
          title: "Lighthouse CLI",
          subTitle:
            "CLI that provides developers with full control over file management directly from your terminal with simple commands.",
        },
        {
          title: "Cross-Platform Flexibility",
          subTitle: `Whether you're building web apps, mobile applications, or desktop solutions, the SDK and CLI ensure compatibility across various platforms`,
        },
      ],
    },
    {
      title: "Encryption SDK & Token Gating",
      subTitle: "Secure Your Data with Advanced Encryption and Access Controls",
      description:
        "Use our encryption sdk to easily store private files and token gate them with onchain NFT, Token Ownership and Much more",
      icon: "/suitsIcon/encryption.png",
      link: "https://docs.lighthouse.storage/how-to/encryption-features",
      buttonText: "Learn More",
      featureCard: [
        {
          title: "Threshold Encryption",
          subTitle:
            "Protect your data with Lighthouse Kavach, utilizing top-tier encryption techniques such as BLS Threshold Cryptography to ensure maximum security.",
        },
        {
          title: "Token Gating",
          subTitle:
            "Implement access control and token gating  using signatures from EVM, Solana, Cosmos, Passkeys and zkTLS",
        },
        {
          title: "Multiple Networks Supported",
          subTitle:
            "Easily manage access permissions and authenticate user identities using a variety of wallets and networks.",
        },
      ],
    },
  ],
  StorageFeature: [
    {
      icon: "/suitsIcon/suitsIcon1.svg",
      title: "Lighthouse Files",
      description:
        "Easy to use application that allows you to Login, Store and Share files securely across the web",
      link: "https://files.lighthouse.storage/",
    },
    {
      icon: "/suitsIcon/suitsIcon2.svg",
      title: "Lighthouse SDK",
      description:
        "Lighthouse Software Developer Kit comprises of all the tools developers need to integrate Lighthouse.",
      link: "https://docs.lighthouse.storage/how-to/create-an-api-key",
    },

    {
      icon: "/suitsIcon/suitsIcon3.svg",
      title: "Lighthouse CLI",
      description:
        "All Lighthouse features available through the convenience of the Command Line Interface ",
      link: "https://docs.lighthouse.storage/cli-tool/overview",
    },
    {
      icon: "/suitsIcon/suitsIcon4.svg",
      title: "Lighthouse Kavach",
      description:
        "Store private files on the distributed web with secure encryption and access control features through Lighthouse Kavach",
      link: "https://docs.lighthouse.storage/how-to/upload-encrypted-data",
    },
  ],

  PricingFAQs: [
    {
      attributes: {
        question: "What are Add-ons and how do they work?",
        answer:
          "Add-ons are additional services you can opt for on top of your base storage plans. These include features like Encryption & Token Gating, IPNS, Migration Support, SLAs, Custom Gateway, and Direct Customer Support. They are designed to extend the core functionality of your Lighthouse plan.",
      },
    },
    {
      attributes: {
        question: "Which storage providers and billing periods are available?",
        answer: hideFilecoin
          ? "Lighthouse offers recurring plans on IPFS and Walrus. IPFS plans are available monthly or annually, while Walrus plans are currently billed monthly."
          : "Lighthouse offers recurring plans on Filecoin and Walrus. Filecoin plans are available monthly or annually, while Walrus plans are currently billed monthly.",
      },
    },
    {
      attributes: {
        question: "What is the AI Memory limit?",
        answer:
          "Every plan includes Lighthouse Memory entries your AI agents can store: Lite plans include 25,000, Pro plans 50,000 and Premium plans 100,000 along with priority support. Free accounts get 10,000 memories for a 14-day trial, starting from their first memory. The allowances of all your active paid plans are added together into one pool, and deleting a memory frees its slot.",
      },
    },
  ],

  MainSiteFAQs: [
    {
      attributes: {
        question: "How long will data be stored on Lighthouse?",
        answer: hideFilecoin
          ? "Your data remains stored while your Lighthouse plan is active and within the limits of the selected provider plan. IPFS plans can be billed monthly or annually, and Walrus plans are currently billed monthly."
          : "Your data remains stored while your Lighthouse plan is active and within the limits of the selected provider plan. Filecoin plans can be billed monthly or annually, and Walrus plans are currently billed monthly.",
      },
    },
    {
      attributes: {
        question: "Can I upload private/sensitive data to Lighthouse?",
        answer:
          "Yes, but sensitive data should be encrypted before upload. Lighthouse provides encryption and access-control features where available, and add-on availability may vary by storage provider.",
      },
    },
    {
      attributes: {
        question: "Can I edit/delete files uploaded to Lighthouse?",
        answer:
          "Files can be removed from Lighthouse-managed storage where supported. Because IPFS uses content-addressed data and decentralized nodes may cache public files, deletion cannot guarantee that every third-party copy disappears. For workflows that need updates, use mutable references such as IPNS.",
      },
    },
    {
      attributes: {
        question: hideFilecoin
          ? "How is it different from IPFS?"
          : "How is it different from IPFS and Filecoin?",
        answer: hideFilecoin
          ? "IPFS provides content addressing and peer-to-peer data distribution, but nothing keeps your files available unless someone pins them. Lighthouse keeps your data pinned and gives you an app, SDK, CLI, gateways, billing, and optional add-ons for storing data on IPFS and Walrus without running your own nodes."
          : "IPFS provides content addressing and peer-to-peer data distribution, while Filecoin adds paid storage deals on top of IPFS. Lighthouse simplifies that stack by giving you an app, SDK, CLI, gateways, billing, and optional add-ons for storing data on providers such as Filecoin and Walrus without managing storage deals directly.",
      },
    },
    {
      attributes: {
        question: "Which chains does it support?",
        answer:
          "You can build on any network and store your data on Lighthouse. Lighthouse is chain agnostic, so your storage workflow does not need to be tied to a specific chain.",
      },
    },
  ],

  TurbyFAQs: [
    {
      attributes: {
        question: "What is Turby?",
        answer:
          "Turby is the official mascot of Lighthouse. The Turby NFT represents Lighthouse culture and the community around long-term data availability.",
      },
    },
    {
      attributes: {
        question: "When does the mint go live?",
        answer:
          "The Turby mint goes live on 5 February at 13:30 UTC (7:00 PM IST).",
      },
    },
    {
      attributes: {
        question: "How long will the mint be live?",
        answer:
          "The mint will be live for 7 days, ending on 12 February at 13:30 UTC.",
      },
    },
    {
      attributes: {
        question: "What network is the mint on?",
        answer: "The mint is live on Base mainnet.",
      },
    },
    {
      attributes: {
        question: "How much does it cost to mint?",
        answer: "Each Turby NFT costs approximately 0.01 ETH.",
      },
    },
    {
      attributes: {
        question: "How many can I mint?",
        answer: "Each wallet can mint up to 10 Turby NFTs.",
      },
    },
    {
      attributes: {
        question: "How are Turby NFTs stored?",
        answer:
          "Turby NFT artwork and metadata are stored using Lighthouse's storage infrastructure and are designed for long-term accessibility.",
      },
    },
    {
      attributes: {
        question: "Can I trade my Turby NFT?",
        answer:
          "Yes. Turby NFTs can be transferred or traded on supported NFT marketplaces.",
      },
    },
    {
      attributes: {
        question: "Is there a fixed total supply?",
        answer:
          "The mint does not currently display a fixed total supply. Limits are enforced per wallet.",
      },
    },
    {
      attributes: {
        question: "Who is behind Turby?",
        answer: "Turby is created and maintained by the Lighthouse team.",
      },
    },
  ],

  Documentation: {
    title: "Lighthouse Documentation",
    subtitle:
      hideFilecoin
        ? "Lighthouse is a decentralized storage protocol built on IPFS with support for networks like Walrus."
        : "Lighthouse is a decentralized storage protocol built on IPFS with support for networks like Filecoin and Walrus.",
    bannerImage:
      "https://gateway.lighthouse.storage/ipfs/QmSdS3Zxk64vC28LhNy4jJrcYzD4ziqPB69UaR1ufNXib7",
    videURL: "",
    cardTitle: "",
    cardSubtitle: "",
    cards: [{ title: "", subtitle: "", link: "" }],
  },
};

export const socialLinks = {
  linkedin: "https://www.linkedin.com/company/lighthouse-web3",
  twitter: "https://x.com/lighthouseweb3",
  telegram: "https://t.me/LighthouseStorage",
  discord: "https://discord.com/invite/c4a4CGCdJG",
  instagram: "https://www.instagram.com/lighthouseweb3/?igshid=MDM4ZDc5MmU%3D",
  contactMail: "mail@lighthouse.storage",
  contactLink: "https://airtable.com/shrPFC2TgojuOAYO4",
};

export const footerData = {
  // Shared by the storage footer and the memory footer, so both stay in sync.
  sitemap: [
    {
      text: "Memory",
      path: "/",
      link: null,
    },
    {
      text: "Storage",
      path: "/storage",
      link: null,
    },
    {
      text: "Use cases",
      path: "/use-cases",
      link: null,
    },
    {
      text: "FAQ's",
      path: "/faq",
      link: null,
    },
    {
      text: "Blogs",
      path: "/blogs",
      link: null,
    },
    {
      text: "Documentation",
      path: "/documentation",
      link: null,
    },
  ],
  otherLinks: [
    {
      text: "Contact us",
      path: null,
      link: "https://airtable.com/shrPFC2TgojuOAYO4",
    },
    {
      text: "Explorer",
      path: null,
      link: "https://explorer.lighthouse.storage/",
    },
    {
      text: "Report Online Abuse",
      path: null,
      link: "https://docs.google.com/forms/d/16STP-KPftGBCaF5MjQuXBVBOqShIxScFtuPhCAlQJM8/viewform?ts=64a7c2b5&edit_requested=true",
    },

    {
      text: "Talk to Expert",
      path: null,
      link: "https://calendly.com/nanditmehra/30min",
    },
    // The "T&C" link is removed for now, pending a revised terms document.
    // lib/markdown.js looks this entry up by its text; re-add it here with
    // the new link and /terms-condition.md picks it up again.
  ],
};

export const testimonialSection = {
  title: "What <span>builders</span> are saying about <span>Lighthouse</span>",
  subTitle:
    "Testimonials from creative professionals who rely on Lighthouse to shine a light on their work.",
  testimonials: [
    {
      quote:
        "Lighthouse is the missing piece in the web3 ecosystem that enables OKcontract users to directly upload and pin to IPFS transparently.",
      person: "Henri",
      designation: "OKContract",
      img: "/testimonial/henri.jpg",
      link: "https://x.com/hbbiok",
    },
    // {
    //   quote:
    //     "Lighthouse with Macha delivers optimal Decentralized Storage on IPFS and Filecoin. The seamless integration and exceptional speed make it our top pick for Web3 Storage. As a reliable Filecoin Storage Provider, Lighthouse stands out for NFT Data Security, solidifying its role in our decentralized storage infrastructure for Web3.",
    //   person: "Saksham",
    //   designation: "MetaWork Labs",
    //   img: "/testimonial/saksham.jpg",
    //   link: "https://x.com/saxmjain",
    // },
    {
      quote:
        "Great product, inspired team with clear vision. Their decentralized storage functionality is one of a kind scaling quickly with demands of FileMarket user growth",
      person: "lya Orlov",
      designation: "FileMarket",
      img: "/testimonial/lya.png",
      link: "https://x.com/UnderKong",
    },
    {
      quote:
        "Lighthouse, with its incentivized storage, fuels data availability market competition in the realm of modular blockchains like Syscoin. It stands as a more affordable and secure choice compared to cloud storage, ensuring extended data liveness guarantees for participants in the network. Embrace decentralized storage solutions for heightened security and efficiency in blockchain data management.",
      person: "Jagdeep sidhu",
      designation: "Syscoin",
      img: "/testimonial/jagdeep.jpg",
      link: "https://x.com/realSidhuJag",
    },
    // {
    //   quote:
    //     "Lighthouse perpetual storage is the best practice in the FVM community. By integrating Lighthouse SDK, DataverseOS ecosystem dApps can access functions of programmable storage and store user files on Filecoin and customize payment solutions easily!",
    //   person: "Qibing Li",
    //   designation: "DataverseOS",
    //   img: "/testimonial/Qibing.jpg",
    //   link: "",
    // },
    // {
    //   quote:
    //     "The encryption and on-chain access control mechanism enabled by Lighthouse is instrumental to our design and engineering work at Daln. Integrating the SDK into our UI was a breeze.",
    //   person: "Karen",
    //   designation: "Daln",
    //   img: "/testimonial/karen.png",
    //   link: "",
    // },
  ],
};

export const documentationCards = [
  {
    title: "Introduction",
    subTitle: "Learn about Lighthouse and Get Started Quickly with examples",
    link: "https://docs.lighthouse.storage/",
  },
  {
    title: "CLI Commands",
    subTitle:
      "Learn to install the CLI globally on your system using our npm package",

    link: "https://docs.lighthouse.storage/how-to/overview",
  },
  {
    title: "Code Examples",

    subTitle:
      "Many easy to use tutorial and code examples to build your favourite applications",
    link: "https://docs.lighthouse.storage/how-to/create-an-api-key",
  },
  {
    title: "Developers Link",
    subTitle:
      "Check our open-source Github repos to learn more and contribute to Lighthouse",
    link: "https://github.com/lighthouse-web3",
  },
];

export const LifetimePricing = [
  {
    index: 0,
    title: "Beacon",
    cost: "20",
    icon: "/icons/beacon.png",
    icon_light: "/icons/beacon_light.png",
    buttonText: "Get Started",
    features: [
      {
        title: "Total Storage",
        value: "5 GB",
        tooltip: "Total Storage Space",
      },
      // {
      //   title: "Bandwidth",
      //   value: "10 GB",
      //   tooltip: "Additional bandwidth at $0.1 per GB / month",
      // },
      {
        title: "IPFS",
        value: "icon-cross",
        tooltip: "Hot Storage",
      },
      {
        title: "Filecoin",
        value: "icon",
        tooltip: "Storage Backup",
      },
      {
        title: "Encryption & Token Gating",
        value: "icon-cross",
        tooltip: "Get Add-ons for Encryption & Token Gating",
      },
      {
        title: "IPNS",
        value: "icon-cross",
        tooltip: "Get Add-ons for IPNS",
      },
      {
        title: "Migration Support",
        value: "icon-cross",
        tooltip: "Get Add-ons for Migration Support",
      },
    ],
  },
  {
    index: 1,
    title: "Navigator",
    cost: "100",
    icon: "/icons/navigator.png",
    icon_light: "/icons/navigator_light.png",
    buttonText: "Get Started",

    features: [
      {
        title: "Total Storage",
        value: "25 GB",
        tooltip: "Total Storage Space",
      },
      // {
      //   title: "Bandwidth",
      //   value: "50 GB",
      //   tooltip: "Additional bandwidth at $0.1 per GB / month",
      // },
      {
        title: "IPFS",
        value: "icon-cross",
        tooltip: "Hot Storage",
      },
      {
        title: "Filecoin",
        value: "icon",
        tooltip: "Storage Backup",
      },
      {
        title: "Encryption & Token Gating",
        value: "icon-cross",
        tooltip: "Get Add-ons for Encryption & Token Gating",
      },
      {
        title: "IPNS",
        value: "icon-cross",
        tooltip: "Get Add-ons for IPNS",
      },
      {
        title: "Migration Support",
        value: "icon-cross",
        tooltip: "Get Add-ons for Migration Support",
      },
    ],
  },
  {
    index: 2,
    title: "Harbor",
    cost: "500",
    icon: "/icons/harbor.png",
    icon_light: "/icons/harbor_light.png",
    buttonText: "Get Started",

    features: [
      {
        title: "Total Storage",
        value: "150 GB",
        tooltip: "Total Storage Space",
      },
      // {
      //   title: "Bandwidth",
      //   value: "300 GB",
      //   tooltip: "Additional bandwidth at $0.1 per GB / month",
      // },
      {
        title: "IPFS",
        value: "icon-cross",
        tooltip: "Hot Storage",
      },
      {
        title: "Filecoin",
        value: "icon",
        tooltip: "Storage Backup",
      },
      {
        title: "Encryption & Token Gating",
        value: "icon-cross",
        tooltip: "Get Add-ons for Encryption & Token Gating",
      },
      {
        title: "IPNS",
        value: "icon-cross",
        tooltip: "Get Add-ons for IPNS",
      },
      {
        title: "Migration Support",
        value: "icon-cross",
        tooltip: "Get Add-ons for Migration Support",
      },
    ],
  },
];

// --- Shared add-on feature sets (kept in sync with files-dapp) ---
const unavailableAddOnFeatures = [
  {
    title: "Encryption & Token Gating",
    value: "icon-cross",
    tooltip: "Get Add-ons for Encryption & Token Gating",
  },
  {
    title: "IPNS",
    value: "icon-cross",
    tooltip: "Get Add-ons for IPNS",
  },
  {
    title: "Migration Support",
    value: "icon-cross",
    tooltip: "Get Add-ons for Migration Support",
  },
];

const premiumAddOnFeatures = [
  {
    title: "Encryption & Token Gating",
    value: "icon",
    tooltip: "Get Add-ons for Encryption & Token Gating",
  },
  {
    title: "IPNS",
    value: "icon",
    tooltip: "Get Add-ons for IPNS",
  },
  {
    title: "Migration Support",
    value: "icon",
    tooltip: "Get Add-ons for Migration Support",
  },
];

// Encryption & Migration are not yet available for Walrus storage, so they are
// shown disabled with a "Coming soon" tooltip.
const walrusAddOnFeatures = [
  {
    title: "Encryption & Token Gating",
    value: "icon-cross",
    tooltip: "Coming soon",
  },
  {
    title: "IPNS",
    value: "icon-cross",
    tooltip: "Get Add-ons for IPNS",
  },
  {
    title: "Migration Support",
    value: "icon-cross",
    tooltip: "Coming soon",
  },
];

// memory = Lighthouse Memory entries the plan includes — mirrors memoryLimit in
// lighthouse-backend config/paymentPlans.ts (Lite 25k · Pro 50k · Premium 100k).
// Free tier: memoryTrial in lighthouse-backend constants.ts (10k for 14 days from first use).
// --- Free tier (shown on every network / billing period) ---
const FilecoinFreePlan = {
  index: 100,
  title: "Free",
  cost: "0",
  memory: 10000,
  memoryTrialDays: 14,
  icon: "/icons/free.png",
  icon_light: "/icons/free_light.png",
  buttonText: "Start for Free",
  features: [
    {
      title: "Total Storage",
      value: "5 GB",
      tooltip: "Total Storage Space",
    },
    {
      title: "IPFS",
      value: "icon",
      tooltip: "Hot Storage",
    },
    {
      title: "Filecoin",
      value: "icon",
      tooltip: "Storage Backup",
    },
    ...unavailableAddOnFeatures,
  ],
};

const WalrusFreePlan = {
  index: 101,
  title: "Free",
  cost: "0",
  memory: 10000,
  memoryTrialDays: 14,
  icon: "/icons/free.png",
  icon_light: "/icons/free_light.png",
  buttonText: "Start for Free",
  features: [
    {
      title: "Total Storage",
      value: "100 MB",
      tooltip: "Total Storage Space",
    },
    {
      title: "IPFS",
      value: "icon",
      tooltip: "Hot Storage",
    },
    {
      title: "Walrus",
      value: "icon",
      tooltip: "Storage Backup",
    },
    ...walrusAddOnFeatures,
  ],
};

export const FilecoinMonthlyPricing = [
  FilecoinFreePlan,
  {
    index: 200,
    title: "Lite",
    cost: "12",
    memory: 25000,
    icon: "/icons/lite.png",
    icon_light: "/icons/lite_light.png",
    buttonText: "Get Started",
    features: [
      {
        title: "Total Storage",
        value: "500 GB",
        tooltip: "Total Storage Space",
      },
      {
        title: "IPFS",
        value: "icon",
        tooltip: "Hot Storage",
      },
      {
        title: "Filecoin",
        value: "icon",
        tooltip: "Storage Backup",
      },
      ...unavailableAddOnFeatures,
    ],
  },
  {
    index: 201,
    title: "Premium",
    icon: "/icons/premium.png",
    icon_light: "/icons/premium_light.png",
    cost: "49",
    memory: 100000,
    prioritySupport: true,
    buttonText: "Get Started",
    features: [
      {
        title: "Total Storage",
        value: "2.5 TB",
        tooltip: "Total Storage Space",
      },
      {
        title: "IPFS",
        value: "icon",
        tooltip: "Hot Storage",
      },
      {
        title: "Filecoin",
        value: "icon",
        tooltip: "Storage Backup",
      },
      ...premiumAddOnFeatures,
    ],
  },
];

export const FilecoinAnnualPricing = [
  FilecoinFreePlan,
  {
    index: 7,
    title: "Lite",
    cost: "120",
    memory: 25000,
    icon: "/icons/lite.png",
    icon_light: "/icons/lite_light.png",
    buttonText: "Get Started",
    features: [
      {
        title: "Total Storage",
        value: "500 GB",
        tooltip: "Total Storage Space",
      },
      {
        title: "IPFS",
        value: "icon",
        tooltip: "Hot Storage",
      },
      {
        title: "Filecoin",
        value: "icon",
        tooltip: "Storage Backup",
      },
      ...unavailableAddOnFeatures,
    ],
  },
  {
    index: 8,
    title: "Premium",
    icon: "/icons/premium.png",
    icon_light: "/icons/premium_light.png",
    cost: "499",
    memory: 100000,
    prioritySupport: true,
    buttonText: "Get Started",
    features: [
      {
        title: "Total Storage",
        value: "2.5 TB",
        tooltip: "Total Storage Space",
      },
      {
        title: "IPFS",
        value: "icon",
        tooltip: "Hot Storage",
      },
      {
        title: "Filecoin",
        value: "icon",
        tooltip: "Storage Backup",
      },
      ...premiumAddOnFeatures,
    ],
  },
];

export const WalrusMonthlyPricing = [
  WalrusFreePlan,
  {
    index: 203,
    title: "Lite",
    cost: "11",
    memory: 25000,
    icon: "/icons/lite.png",
    icon_light: "/icons/lite_light.png",
    buttonText: "Get Started",
    features: [
      {
        title: "Total Storage",
        value: "250 GB",
        tooltip: "Total Storage Space",
      },
      {
        title: "IPFS",
        value: "icon",
        tooltip: "Hot Storage",
      },
      {
        title: "Walrus",
        value: "icon",
        tooltip: "Storage Backup",
      },
      ...walrusAddOnFeatures,
    ],
  },
  {
    index: 205,
    title: "Premium",
    icon: "/icons/premium.png",
    icon_light: "/icons/premium_light.png",
    cost: "79",
    memory: 100000,
    prioritySupport: true,
    buttonText: "Get Started",
    features: [
      {
        title: "Total Storage",
        value: "2.5 TiB",
        tooltip: "Total Storage Space",
      },
      {
        title: "IPFS",
        value: "icon",
        tooltip: "Hot Storage",
      },
      {
        title: "Walrus",
        value: "icon",
        tooltip: "Storage Backup",
      },
      ...walrusAddOnFeatures,
    ],
  },
];

// Filecoin deprecation experiment: the IPFS plans list IPFS only, without the "Filecoin" (Storage Backup) row.
if (hideFilecoin) {
  for (const plans of [FilecoinMonthlyPricing, FilecoinAnnualPricing]) {
    for (const plan of plans) {
      // The free plan object is shared by both lists; filtering it twice is harmless.
      plan.features = plan.features.filter((feature) => feature.title !== "Filecoin");
    }
  }
}

// Backwards-compatible aliases (Filecoin is the default network)
export const MonthlyPricing = FilecoinMonthlyPricing;
export const AnnualPricing = FilecoinAnnualPricing;

export const AddOnsPricing = [
  {
    index: 1,
    title: "Pro",
    cost: "99",
    icon: "/icons/addOn.png",
    icon_light: "/icons/addOn.png",
    buttonText: "Get Add-ons",
    features: [
      {
        title: "Encryption & Token Gating",
        value: "icon",
        tooltip: "Get Add-ons for Encryption & Token Gating",
      },
      {
        title: "IPNS",
        value: "icon",
        tooltip: "Get Add-ons for IPNS",
      },
      {
        title: "Migration Support",
        value: "icon",
        tooltip: "Get Add-ons for Migration Support",
      },
      {
        title: "SLAs",
        value: "icon",
        tooltip: "Get Add-ons for SLAs",
      },
      {
        title: "Custom Gateway",
        value: "icon",
        tooltip: "Get Add-ons for Custom Gateway",
      },
      {
        title: "Direct Customer Support",
        value: "icon",
        tooltip: "Get Add-ons for Direct Customer Support",
      },
    ],
    onlyShow: true,
  },
  {
    index: 1,
    title: "Customize",
    cost: "Custom",
    icon: "/icons/customize_addOn.png",
    icon_light: "/icons/customize_addOn.png",
    buttonText: "Contact Our Sales Team",
    features: [
      {
        title: "Encryption & Token Gating",
        value: "icon",
        tooltip: "Get Add-ons for Encryption & Token Gating",
      },
      {
        title: "IPNS",
        value: "icon",
        tooltip: "Get Add-ons for IPNS",
      },
      {
        title: "Migration Support",
        value: "icon",
        tooltip: "Get Add-ons for Migration Support",
      },
      {
        title: "SLAs",
        value: "icon",
        tooltip: "Get Add-ons for SLAs",
      },
      {
        title: "Custom Gateway",
        value: "icon",
        tooltip: "Get Add-ons for Custom Gateway",
      },
      {
        title: "Direct Customer Support",
        value: "icon",
        tooltip: "Get Add-ons for Direct Customer Support",
      },
    ],
    onlyShow: true,
  },
];
