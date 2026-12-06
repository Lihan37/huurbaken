import type { Locale } from "./routes";
const nl = {
  nav: {
    home: "Home",
    process: "Werkwijze",
    properties: "Vastgoed",
    about: "Over ons",
    contact: "Contact",
    privacy: "Privacy",
  },
  assess: "Vraag een beoordeling aan",
  how: "Zo werkt het",
  learn: "Maak kennis met Huurbaken",
  allProperties: "Welk vastgoed past bij ons?",
  menu: "Menu openen",
  close: "Menu sluiten",
  skip: "Naar de inhoud",
  language: "Taal kiezen",
  hero: {
    eyebrow: "RECHTSTREEKSE AANKOOP · DUITSLAND",
    title: "Verhuurd vastgoed.",
    italic: "Zonder omwegen.",
    description:
      "Huurbaken koopt verhuurd woonvastgoed in Duitsland. Van één appartement tot een heel woongebouw: rechtstreeks, met aandacht voor huurders en uw plannen.",
    footnote: "Een eerste verkenning, zonder verkoopverplichting.",
    imageAlt:
      "Karakteristiek woongebouw in Berlijn met een lichte gevel, balkons en klimplanten",
    imageLabel: "Een nieuw hoofdstuk begint met helderheid.",
    imageSub: "Voor eigenaren van verhuurd vastgoed",
    scope: "APPARTEMENTEN · WOONHUIZEN · WOONGEBOUWEN",
  },
  trust: [
    "Rechtstreeks met de koper",
    "Bestaande huurcontracten welkom",
    "U beslist over de volgende stap",
  ],
  intro: {
    eyebrow: "VASTGOED VERKOPEN, MET OVERZICHT",
    title: "Eenvoudig waar het kan.\nZorgvuldig waar het telt.",
    description:
      "U wilt weten waar u aan toe bent. Daarom begint onze aanpak met uw situatie, heldere vragen en één rechtstreeks gesprek. Zonder dat u eerst uw pand of uw plannen hoeft te veranderen.",
    cards: [
      {
        title: "Eén gesprekspartner",
        text: "U spreekt met de potentiële koper zelf. Geen overdracht tussen bemiddelaars, maar duidelijkheid over wie er aan tafel zit.",
      },
      {
        title: "Verkoop in verhuurde staat",
        text: "Een bestaande huurovereenkomst hoort bij het pand. We nemen de verhuursituatie vanaf het begin mee in de beoordeling.",
      },
      {
        title: "Uw tempo, uw afweging",
        text: "U verkent uw opties zonder verkoopverplichting. Een voorstel is een mogelijkheid om te overwegen, geen reden om te haasten.",
      },
    ],
  },
  properties: {
    eyebrow: "WAAR WE NAAR KIJKEN",
    title: "Elk pand een eigen verhaal.\nElke eigenaar een eigen plan.",
    description:
      "Van één verhuurd appartement tot een complete portefeuille: we bekijken residentieel vastgoed in Duitsland op zijn eigen merites.",
    items: [
      {
        title: "Verhuurde appartementen",
        text: "Van een afzonderlijk appartement tot meerdere woningen binnen een complex. Ook met een lopende huurovereenkomst.",
        tag: "Eén woning, een gerichte aanpak",
        alt: "Lichte residentiële gevel met ramen en balkons tegen een blauwe lucht",
      },
      {
        title: "Verhuurde woonhuizen",
        text: "Vrijstaande woningen, twee-onder-een-kapwoningen en rijwoningen die als woonruimte worden verhuurd.",
        tag: "Een woonhuis met perspectief",
        alt: "Traditioneel rood bakstenen woonhuis in Coesfeld tussen bomen en groen",
      },
      {
        title: "Woongebouwen",
        text: "Residentiële gebouwen met meerdere wooneenheden. We bekijken het pand en de verhuursituatie als geheel.",
        tag: "Meerdere woningen, één gesprek",
        alt: "Moderne woonarchitectuur in Berlijn met glazen balkons",
      },
      {
        title: "Vastgoedportefeuilles",
        text: "Meerdere residentiële panden in één traject bespreken. Met aandacht voor de samenhang én elk afzonderlijk object.",
        tag: "Overzicht over het geheel",
        alt: "Bakstenen woongebouw op een straathoek in Ratingen",
      },
    ],
    discuss: "Bespreek dit type vastgoed",
  },
  process: {
    eyebrow: "EEN HELDERE ROUTE NAAR VERKOOP",
    title: "Geen sprong in het diepe.\nEen stap die u overziet.",
    description:
      "Van de eerste gegevens tot een mogelijk aankoopvoorstel: u weet welke stap volgt en wanneer er een beslissing van u wordt gevraagd.",
    short: [
      {
        title: "Vertel ons over uw pand",
        text: "Deel een paar gegevens over uw vastgoed en uw wensen. Dat is ons vertrekpunt.",
      },
      {
        title: "We verkennen de mogelijkheden",
        text: "We bekijken de informatie en gaan met u in gesprek over een mogelijke aankoop.",
      },
      {
        title: "Samen een stap verder",
        text: "Past het van beide kanten? Dan bespreken we een voorstel en de vervolgstappen.",
      },
    ],
    steps: [
      {
        title: "Deel uw vastgoedgegevens",
        text: "Vul het formulier in met het type vastgoed, de locatie en de verhuursituatie. Extra informatie mag, maar is niet nodig om kennis te maken.",
      },
      {
        title: "Eerste beoordeling",
        text: "We bekijken de informatie die u heeft gedeeld. Als er gegevens ontbreken, vragen we u om een toelichting.",
      },
      {
        title: "Persoonlijk gesprek",
        text: "We bespreken uw wensen, het pand en eventuele aandachtspunten. Een bezichtiging of aanvullende documentatie kan onderdeel zijn van deze fase.",
      },
      {
        title: "Mogelijk aankoopvoorstel",
        text: "Als het vastgoed past, kunnen we een voorstel doen. U krijgt de ruimte om dit te bekijken en onafhankelijk advies in te winnen.",
      },
      {
        title: "Afspraken en afronding",
        text: "Bij wederzijdse overeenstemming worden de voorwaarden vastgelegd en stemmen we de verdere afhandeling af met de betrokken professionals.",
      },
    ],
    note: "Een aanvraag is vrijblijvend. Een aankoop, prijs of doorlooptijd kan niet vooraf worden gegarandeerd.",
  },
  about: {
    eyebrow: "OVER HUURBAKEN",
    title: "Vastgoed is zakelijk.\nVerkopen is persoonlijk.",
    description:
      "Huurbaken is een fictief Duits vastgoedbedrijf met een helder uitgangspunt: de verkoop van verhuurd residentieel vastgoed begrijpelijk en persoonlijk maken.",
    body: "Achter elk pand zit een verhaal. Misschien verandert uw situatie, wilt u uw portefeuille vereenvoudigen of onderzoekt u gewoon uw opties. Onze aanpak begint met luisteren. Daarna kijken we zorgvuldig naar het vastgoed, de bestaande huurrelaties en uw wensen.",
    quote: "Een volgende stap begint met een goed gesprek.",
    valuesTitle: "Onze uitgangspunten",
    values: [
      {
        title: "Helderheid",
        text: "Begrijpelijke informatie, transparante gesprekken en geen onrealistische beloften.",
      },
      {
        title: "Zorgvuldigheid",
        text: "Aandacht voor de eigenaar, het vastgoed en de mensen die er wonen.",
      },
      {
        title: "Persoonlijk contact",
        text: "Een open gesprek over wat voor u belangrijk is, zonder druk om te verkopen.",
      },
    ],
    fiction:
      "HUURBAKEN is een fictief merk, ontwikkeld voor een sollicitatieopdracht. Deze website vertegenwoordigt geen actief vastgoedbedrijf.",
  },
  faq: {
    eyebrow: "GOED OM TE WETEN",
    title: "Uw vragen.\nHeldere antwoorden.",
    intro: "Meer weten over uw eigen situatie? We denken graag met u mee.",
    items: [
      {
        q: "Kan ik mijn woning verkopen met huurders erin?",
        a: "Huurbaken richt zich op verhuurd residentieel vastgoed. Een lopende huurovereenkomst is dus een uitgangspunt voor het gesprek. De specifieke situatie en voorwaarden worden zorgvuldig bekeken.",
      },
      {
        q: "Welk vastgoed komt in aanmerking?",
        a: "We bekijken verhuurde appartementen, woonhuizen, woongebouwen en residentiële portefeuilles in Duitsland. Of een mogelijke aankoop past, hangt af van het object en de beschikbare informatie.",
      },
      {
        q: "Is een aanvraag vrijblijvend?",
        a: "Ja. Het delen van uw gegevens verplicht u niet tot verkoop en houdt geen toezegging tot aankoop in.",
      },
      {
        q: "Hoe wordt een mogelijk voorstel bepaald?",
        a: "Een beoordeling kan onder meer rekening houden met de locatie, staat, verhuursituatie en beschikbare documentatie. Er wordt geen prijs of doorlooptijd vooraf gegarandeerd.",
      },
      {
        q: "Wat gebeurt er met mijn gegevens?",
        a: "Als de website is geconfigureerd, worden uw gegevens veilig opgeslagen voor de behandeling van uw aanvraag. Op de privacypagina leest u meer over de verwerking en de beperkingen van deze demonstratiewebsite.",
      },
    ],
  },
  cta: {
    eyebrow: "UW VASTGOED. UW VOLGENDE STAP.",
    title: "Laten we de mogelijkheden\nhelder krijgen.",
    text: "Een paar gegevens over uw pand zijn genoeg om het gesprek te beginnen. Een verkoopbeslissing komt later.",
    note: "Vrijblijvend · Rechtstreeks · Met aandacht",
  },
  contact: {
    eyebrow: "UW EERSTE STAP, VRIJBLIJVEND",
    title: "Vertel ons over uw pand.\nWij beginnen met luisteren.",
    description:
      "Deel uw contact- en vastgoedgegevens voor een eerste beoordeling. U hoeft nog geen documenten klaar te hebben of een verkoopbeslissing te nemen.",
    titleForm: "Uw vastgoed, in het kort",
    subtitle: "Deel wat u al weet. Velden met een * zijn verplicht.",
    yourDetails: "Uw contactgegevens",
    propertyDetails: "Het vastgoed dat u wilt bespreken",
    extra: "Aanvullende informatie",
    name: "Volledige naam",
    email: "E-mailadres",
    phone: "Telefoonnummer",
    city: "Plaats van het vastgoed",
    type: "Type vastgoed",
    rental: "Verhuursituatie",
    message: "Wat wilt u ons meegeven?",
    size: "Oppervlakte (m²)",
    units: "Aantal wooneenheden",
    preferred: "Voorkeur voor contact",
    choose: "Maak een keuze",
    types: ["Appartement", "Woonhuis", "Woongebouw", "Portefeuille"],
    rentals: [
      "Volledig verhuurd",
      "Gedeeltelijk verhuurd",
      "Momenteel niet verhuurd",
    ],
    methods: ["E-mail", "Telefoon"],
    consent:
      "Ik heb de privacy-informatie gelezen en geef toestemming om mijn gegevens te verwerken voor deze aanvraag.",
    privacyLink: "Lees de privacy-informatie",
    submit: "Verstuur mijn aanvraag",
    submitting: "Aanvraag versturen…",
    successTitle: "Uw aanvraag is ontvangen.",
    success:
      "Uw gegevens zijn veilig opgeslagen. HUURBAKEN is een fictief bedrijf; er volgt geen echte aankoop of opvolging.",
    again: "Nog een aanvraag",
    unavailable:
      "Dit is een demonstratiewebsite. Aanvragen kunnen pas worden verzonden nadat de beveiligde opslag is ingesteld. Uw gegevens worden nu niet opgeslagen.",
    error: "Uw aanvraag kon niet worden opgeslagen. Probeer het later opnieuw.",
    rate: "U heeft meerdere aanvragen verstuurd. Probeer het over een uur opnieuw.",
    invalid: "Controleer de gemarkeerde velden.",
    required: "Vul dit veld correct in.",
    emailError: "Vul een geldig e-mailadres in.",
    phoneError: "Vul een geldig telefoonnummer in (7–20 tekens).",
    consentError: "Uw toestemming is nodig om de aanvraag te verwerken.",
    tooLong: "Deze tekst is te lang.",
    numberError: "Vul een positief geheel getal in.",
    sideTitle: "Wat gebeurt er daarna?",
    sideItems: [
      "We bekijken uw gegevens en de verhuursituatie.",
      "We nemen contact op via uw gekozen contactvoorkeur.",
      "Samen bespreken we of een vervolgstap past.",
    ],
    safety: "Beveiligde verwerking. Alleen voor uw aanvraag.",
    emailHelp: "Voor contact over uw aanvraag.",
    phoneHelp: "Inclusief landcode, bijvoorbeeld +49.",
    cityHelp: "De plaats waar het vastgoed in Duitsland ligt.",
    extraHelp:
      "Heeft u deze informatie niet bij de hand? U kunt dit overslaan.",
    messageHelp:
      "Bijvoorbeeld uw plannen, vragen of bijzonderheden van het pand.",
    reassurance: "U zit nergens aan vast.",
    reassuranceText:
      "Een aanvraag is een eerste verkenning. Een aankoop, prijs of doorlooptijd staat niet vooraf vast.",
    formLabel: "VRIJBLIJVENDE VASTGOEDBEOORDELING",
    demoNote:
      "Demonstratiewebsite: gebruik bij het testen alleen fictieve gegevens. Er volgt geen echte aankoop of opvolging.",
  },
  footer: {
    tagline: "Een helder baken.\nEen volgende stap.",
    explore: "Ontdek Huurbaken",
    contact: "Uw vastgoed bespreken?",
    contactText: "Begin met een vrijblijvende kennismaking.",
    region: "Residentieel vastgoed in Duitsland",
    copyright: "HUURBAKEN · Fictief merk voor een sollicitatieopdracht.",
    credits: "Met aandacht voor vastgoed en mensen.",
  },
  privacy: {
    eyebrow: "UW GEGEVENS",
    title: "Privacy begint\nmet duidelijkheid.",
    intro:
      "Deze demonstratiewebsite is gemaakt voor een sollicitatieopdracht. HUURBAKEN is geen actief vastgoedbedrijf. Dien geen gevoelige of echte persoonsgegevens in tijdens het testen.",
    sections: [
      {
        title: "Welke gegevens?",
        text: "Het aanvraagformulier vraagt om uw naam, e-mailadres, telefoonnummer, plaats, vastgoedtype, verhuursituatie en toestemming. Een bericht, oppervlakte, aantal eenheden en contactvoorkeur zijn optioneel.",
      },
      {
        title: "Doel en opslag",
        text: "Als Supabase is ingesteld, worden gegevens uitsluitend server-side opgeslagen in een afgeschermde database om de aanvraag vast te leggen. Zonder configuratie wordt niets opgeslagen en toont het formulier een melding. Er worden geen gegevens aan advertentieplatforms verstrekt.",
      },
      {
        title: "Beveiliging en bewaartermijn",
        text: "Geprivilegieerde sleutels blijven op de server. De database is afgeschermd voor publieke toegang. Voor misbruikpreventie wordt een met een geheime sleutel gehashte IP-code in een apart register gebruikt voor een venster van één uur en bij een volgend verzoek verwijderd. De beheerder moet testaanvragen na beoordeling verwijderen en vóór echte ingebruikname een bewaarbeleid instellen.",
      },
      {
        title: "Uw keuzes en rechten",
        text: "Toestemming is vereist om dit formulier te verzenden. U kunt de website gebruiken zonder gegevens in te dienen. Voor echte ingebruikname moet de beheerder een verifieerbaar privacycontact en een procedure voor inzage, correctie, verwijdering en intrekking van toestemming publiceren.",
      },
      {
        title: "Cookies en technische gegevens",
        text: "Deze website gebruikt geen advertentie- of analysecookies. De hostingprovider kan technische loggegevens verwerken. Taalkeuze wordt via de URL bepaald.",
      },
      {
        title: "Voor echte ingebruikname",
        text: "De verantwoordelijke organisatie, contactgegevens, rechtsgrond, bewaartermijn, verwerkersafspraken en eventuele internationale doorgiften moeten worden vastgesteld en juridisch beoordeeld. Deze tekst is een beschrijving van de demonstratie, geen definitieve privacyverklaring.",
      },
    ],
  },
  meta: {
    home: "Verkoop uw verhuurde woning met aandacht",
    process: "Zo werkt onze aanpak",
    properties: "Verhuurd residentieel vastgoed",
    about: "Een persoonlijke aanpak voor uw vastgoed",
    contact: "Bespreek uw vastgoed",
    privacy: "Privacy-informatie",
  },
  headerAssess: "Uw vastgoed bespreken",
  optional: "Optioneel",
  imageryNote: "Architectuur ter illustratie · geen eigen bezit",
  trustLabels: [
    "Korte lijnen",
    "Een realistisch vertrekpunt",
    "De regie blijft bij u",
  ],
  perspective: {
    eyebrow: "AANDACHT VOOR HET GEHEEL",
    title: "Een pand is meer\ndan een bezit.",
    description:
      "Het is ook een thuis, een verantwoordelijkheid en een deel van uw verhaal. Daarom kijken we verder dan de gevel.",
    items: [
      {
        title: "Het vastgoed",
        text: "Locatie, staat en de beschikbare documentatie.",
      },
      {
        title: "De verhuursituatie",
        text: "Bestaande overeenkomsten en het gebruik van het pand.",
      },
      {
        title: "Uw plannen",
        text: "Uw afwegingen, verwachtingen en gewenste vervolgstap.",
      },
    ],
    photoAlt:
      "Detail van de lichte gevel en groene klimplanten van een Berlijns woongebouw",
  },
  metaDescriptions: {
    home: "Huurbaken koopt verhuurd woonvastgoed in Duitsland. Van één appartement tot een heel woongebouw: rechtstreeks, met aandacht voor huurders en uw plannen.",
    process:
      "Zo werkt het verkopen van verhuurd vastgoed aan Huurbaken: van uw eerste aanvraag tot een mogelijk voorstel. Helder, persoonlijk en vrijblijvend.",
    properties:
      "Bekijk welke verhuurde appartementen, woonhuizen, woongebouwen en residentiële portefeuilles in Duitsland Huurbaken in overweging neemt.",
    about:
      "Maak kennis met de aanpak achter Huurbaken: rechtstreeks contact, duidelijke verwachtingen en aandacht voor eigenaren en huurders.",
    contact:
      "Vraag vrijblijvend een eerste beoordeling aan van uw verhuurde vastgoed in Duitsland. Deel uw gegevens via het beveiligde formulier.",
    privacy:
      "Lees hoe deze fictieve Huurbaken-website omgaat met aanvraaggegevens, toestemming, veilige opslag en privacy.",
  },
};
const en: typeof nl = {
  nav: {
    home: "Home",
    process: "How it works",
    properties: "Property types",
    about: "About us",
    contact: "Contact",
    privacy: "Privacy",
  },
  assess: "Get a property assessment",
  how: "How it works",
  learn: "Get to know Huurbaken",
  allProperties: "Explore the properties we consider",
  menu: "Open menu",
  close: "Close menu",
  skip: "Skip to content",
  language: "Choose language",
  hero: {
    eyebrow: "DIRECT PROPERTY ACQUISITION · GERMANY",
    title: "Rented property.",
    italic: "A direct way forward.",
    description:
      "Huurbaken buys rented residential property in Germany. From one apartment to an entire building: a direct conversation, with consideration for your tenants and your plans.",
    footnote: "An initial conversation. No obligation to sell.",
    imageAlt:
      "Characterful residential building in Berlin with a pale facade, balconies and climbing plants",
    imageLabel: "A new chapter starts with clarity.",
    imageSub: "For owners of rented residential property",
    scope: "APARTMENTS · RENTAL HOUSES · RESIDENTIAL BUILDINGS",
  },
  trust: [
    "Speak directly with the buyer",
    "Existing tenancies welcome",
    "You decide what comes next",
  ],
  intro: {
    eyebrow: "A CLEARER VIEW OF YOUR SALE",
    title: "Simple where it can be.\nCareful where it matters.",
    description:
      "You want to know where you stand. Our approach starts with your circumstances, clear questions and a direct conversation. You do not need to change your property or your plans before getting in touch.",
    cards: [
      {
        title: "One point of contact",
        text: "Speak with the potential buyer directly. A clear conversation with the people considering your property, without a chain of intermediaries.",
      },
      {
        title: "Sell with tenants in place",
        text: "An existing tenancy is part of the property. We consider the rental arrangements from the very beginning of the assessment.",
      },
      {
        title: "Your pace, your decision",
        text: "Explore your options without committing to a sale. A proposal gives you something to consider, and room to make your own decision.",
      },
    ],
  },
  properties: {
    eyebrow: "THE PROPERTIES WE CONSIDER",
    title: "Every property has a story.\nEvery owner has a plan.",
    description:
      "From one rented apartment to a residential portfolio, we consider properties across Germany on their individual merits.",
    items: [
      {
        title: "Rented apartments",
        text: "From an individual apartment to several homes in one complex. Existing tenancies are welcome.",
        tag: "One home, a focused approach",
        alt: "Pale residential facade with windows and balconies beneath a blue sky",
      },
      {
        title: "Rental houses",
        text: "Detached homes, semi-detached houses and terraced properties rented for residential use.",
        tag: "A house with possibilities",
        alt: "Traditional red-brick house in Coesfeld surrounded by trees and greenery",
      },
      {
        title: "Residential buildings",
        text: "Buildings with multiple residential units. We look at the property and its rental arrangements as a whole.",
        tag: "Several homes, one conversation",
        alt: "Modern residential architecture in Berlin with glass balconies",
      },
      {
        title: "Property portfolios",
        text: "Discuss several residential properties through one process, with attention to the whole and every individual asset.",
        tag: "A view of the whole portfolio",
        alt: "Brick residential building on a street corner in Ratingen",
      },
    ],
    discuss: "Discuss this property type",
  },
  process: {
    eyebrow: "A CLEAR ROUTE THROUGH YOUR SALE",
    title: "No leap into the unknown.\nA step you can see clearly.",
    description:
      "From the first property details to a potential purchase proposal, understand what happens next and when a decision is yours to make.",
    short: [
      {
        title: "Tell us about your property",
        text: "Share a few details about your property and your plans. That is our starting point.",
      },
      {
        title: "We explore the possibilities",
        text: "We review the information and speak with you about a potential purchase.",
      },
      {
        title: "Take the next step together",
        text: "If it feels right for both sides, we discuss a proposal and the steps ahead.",
      },
    ],
    steps: [
      {
        title: "Share your property details",
        text: "Complete the form with the property type, location and rental status. Extra information is welcome, but not needed to start a conversation.",
      },
      {
        title: "Initial assessment",
        text: "We review the information you have shared. If anything is missing, we may ask you for further details.",
      },
      {
        title: "A personal conversation",
        text: "We discuss your plans, the property and any considerations. A viewing or additional documents may be part of this stage.",
      },
      {
        title: "A potential purchase proposal",
        text: "If the property is a suitable fit, we may make a proposal. You have room to consider it and seek independent advice.",
      },
      {
        title: "Agreement and completion",
        text: "Where both parties agree, the terms are documented and the remaining steps are coordinated with the relevant professionals.",
      },
    ],
    note: "An enquiry is non-binding. A purchase, price or completion timeline cannot be guaranteed in advance.",
  },
  about: {
    eyebrow: "ABOUT HUURBAKEN",
    title: "Property is business.\nSelling is personal.",
    description:
      "Huurbaken is a fictional German property company with a clear idea: make selling rented residential real estate understandable and personal.",
    body: "Behind every property is a story. Your circumstances may be changing, you may be simplifying your portfolio, or simply exploring your options. Our approach starts with listening. We then carefully consider the property, existing tenancies and your plans.",
    quote: "A next step begins with a good conversation.",
    valuesTitle: "What guides us",
    values: [
      {
        title: "Clarity",
        text: "Understandable information, transparent conversations and no unrealistic promises.",
      },
      {
        title: "Care",
        text: "Consideration for the owner, the property and the people who call it home.",
      },
      {
        title: "Personal contact",
        text: "An open conversation about what matters to you, without pressure to sell.",
      },
    ],
    fiction:
      "HUURBAKEN is a fictional brand developed for a hiring challenge. This website does not represent an active property business.",
  },
  faq: {
    eyebrow: "GOOD TO KNOW",
    title: "Your questions.\nClear answers.",
    intro: "Wondering about your particular situation? Let’s talk it through.",
    items: [
      {
        q: "Can I sell a property with tenants in place?",
        a: "Huurbaken focuses on rented residential property. An existing tenancy is therefore a starting point for the conversation. The specific circumstances and terms are reviewed carefully.",
      },
      {
        q: "What types of property do you consider?",
        a: "We consider rented apartments, houses, residential buildings and residential portfolios in Germany. A potential purchase depends on the property and the information available.",
      },
      {
        q: "Does an enquiry commit me to anything?",
        a: "No. Sharing your details does not commit you to a sale and does not constitute a commitment to purchase.",
      },
      {
        q: "How is a potential proposal assessed?",
        a: "An assessment may consider the location, condition, rental arrangements and available documentation. No price or completion timeline is guaranteed in advance.",
      },
      {
        q: "What happens to my details?",
        a: "When the website is configured, your details are stored securely to record your enquiry. Our privacy page explains the processing and the limitations of this demonstration website.",
      },
    ],
  },
  cta: {
    eyebrow: "YOUR PROPERTY. YOUR NEXT STEP.",
    title: "Let’s make the\npossibilities clearer.",
    text: "A few details about your property are enough to start a conversation. The decision to sell comes later.",
    note: "Non-binding · Direct · Considered",
  },
  contact: {
    eyebrow: "YOUR FIRST STEP, WITHOUT COMMITMENT",
    title: "Tell us about your property.\nWe’ll start by listening.",
    description:
      "Share your contact and property details for an initial assessment. There is no need to prepare documents or decide on a sale before getting in touch.",
    titleForm: "Your property, at a glance",
    subtitle: "Share what you already know. Fields marked * are required.",
    yourDetails: "Your contact details",
    propertyDetails: "The property you would like to discuss",
    extra: "Additional details",
    name: "Full name",
    email: "Email address",
    phone: "Phone number",
    city: "Property city",
    type: "Property type",
    rental: "Rental status",
    message: "What would you like us to know?",
    size: "Approximate size (m²)",
    units: "Number of units",
    preferred: "Preferred contact method",
    choose: "Please select",
    types: ["Apartment", "House", "Residential building", "Portfolio"],
    rentals: ["Fully rented", "Partly rented", "Currently vacant"],
    methods: ["Email", "Phone"],
    consent:
      "I have read the privacy information and consent to my details being processed for this enquiry.",
    privacyLink: "Read the privacy information",
    submit: "Send my enquiry",
    submitting: "Sending your enquiry…",
    successTitle: "Your enquiry has been received.",
    success:
      "Your details have been stored securely. HUURBAKEN is a fictional company; no real purchase or follow-up will take place.",
    again: "Submit another enquiry",
    unavailable:
      "This is a demonstration website. Enquiries can only be sent once secure storage is configured. Your details are not currently being stored.",
    error: "Your enquiry could not be saved. Please try again later.",
    rate: "You have sent several enquiries. Please try again in one hour.",
    invalid: "Please check the highlighted fields.",
    required: "Please complete this field correctly.",
    emailError: "Please enter a valid email address.",
    phoneError: "Please enter a valid phone number (7–20 characters).",
    consentError: "Your consent is required to process this enquiry.",
    tooLong: "This text is too long.",
    numberError: "Please enter a positive whole number.",
    sideTitle: "What happens next?",
    sideItems: [
      "We review your details and the rental arrangements.",
      "We contact you using your preferred contact method.",
      "Together, we discuss whether a next step makes sense.",
    ],
    safety: "Secure processing. Only for your enquiry.",
    emailHelp: "Used to contact you about your enquiry.",
    phoneHelp: "Include your country code, for example +49.",
    cityHelp: "The city where your property in Germany is located.",
    extraHelp: "Do not have this information to hand? You can leave it blank.",
    messageHelp:
      "For example, your plans, questions or anything specific to the property.",
    reassurance: "There is no commitment to sell.",
    reassuranceText:
      "An enquiry is a first exploration. A purchase, price or timeline is not agreed in advance.",
    formLabel: "NON-BINDING PROPERTY ASSESSMENT",
    demoNote:
      "Demonstration website: please use fictional details when testing. No real purchase or follow-up will take place.",
  },
  footer: {
    tagline: "A clear point of reference.\nA considered next step.",
    explore: "Explore Huurbaken",
    contact: "Let’s discuss your property",
    contactText: "Start with a non-binding conversation.",
    region: "Residential real estate in Germany",
    copyright: "HUURBAKEN · Fictional brand for a hiring challenge.",
    credits: "With care for property and people.",
  },
  privacy: {
    eyebrow: "YOUR INFORMATION",
    title: "Privacy starts\nwith clarity.",
    intro:
      "This demonstration website was created for a hiring challenge. HUURBAKEN is not an active property business. Please do not submit sensitive or real personal information when testing.",
    sections: [
      {
        title: "What information?",
        text: "The enquiry form asks for your name, email address, phone number, property city, property type, rental status and consent. A message, approximate size, unit count and preferred contact method are optional.",
      },
      {
        title: "Purpose and storage",
        text: "When Supabase is configured, information is stored only through the server in a protected database to record your enquiry. Without configuration, nothing is stored and the form displays a notice. No information is shared with advertising platforms.",
      },
      {
        title: "Security and retention",
        text: "Privileged keys remain on the server. The database is protected against public access. For abuse prevention, an IP code hashed with a secret key is used in a separate register for a one-hour window and deleted on a subsequent request. The operator must delete test enquiries after review and establish a retention policy before real use.",
      },
      {
        title: "Your choices and rights",
        text: "Consent is required to send this form. You can use the website without submitting information. Before real use, the operator must publish a verifiable privacy contact and a process for access, correction, deletion and withdrawal of consent.",
      },
      {
        title: "Cookies and technical information",
        text: "This website uses no advertising or analytics cookies. The hosting provider may process technical logs. Language is determined by the URL.",
      },
      {
        title: "Before real use",
        text: "The responsible organisation, contact details, legal basis, retention period, processor agreements and any international transfers must be established and legally reviewed. This text describes the demonstration; it is not a final privacy notice.",
      },
    ],
  },
  meta: {
    home: "Sell your rented property with care",
    process: "How our approach works",
    properties: "Rented residential real estate",
    about: "A personal approach to your property",
    contact: "Discuss your property",
    privacy: "Privacy information",
  },
  headerAssess: "Discuss your property",
  optional: "Optional",
  imageryNote: "Illustrative architecture · not owned by Huurbaken",
  trustLabels: [
    "A direct conversation",
    "A realistic starting point",
    "Your decision",
  ],
  perspective: {
    eyebrow: "CONSIDERING THE WHOLE PICTURE",
    title: "A property is more\nthan an asset.",
    description:
      "It is also a home, a responsibility and a part of your story. That is why we look beyond the facade.",
    items: [
      {
        title: "The property",
        text: "Its location, condition and available documentation.",
      },
      {
        title: "The tenancy",
        text: "Existing agreements and how the property is occupied.",
      },
      {
        title: "Your plans",
        text: "Your priorities, expectations and preferred next step.",
      },
    ],
    photoAlt:
      "Detail of a pale Berlin residential facade with green climbing plants",
  },
  metaDescriptions: {
    home: "Huurbaken buys rented residential property in Germany. From one apartment to an entire building: a direct conversation, with consideration for your tenants and your plans.",
    process:
      "See how selling rented property to Huurbaken works, from your first enquiry to a potential proposal. Clear, personal and non-binding.",
    properties:
      "Explore the rented apartments, houses, residential buildings and property portfolios in Germany considered by Huurbaken.",
    about:
      "Discover the approach behind Huurbaken: direct conversations, clear expectations and consideration for owners and tenants.",
    contact:
      "Request a non-binding initial assessment of your rented property in Germany. Share your details through our secure enquiry form.",
    privacy:
      "Read how this fictional Huurbaken website handles enquiry information, consent, secure storage and privacy.",
  },
};
export const content: Record<Locale, typeof nl> = { nl, en };
