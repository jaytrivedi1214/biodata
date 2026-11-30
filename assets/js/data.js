/* ==========================================================================
   JAY TRIVEDI — MARRIAGE BIODATA & FAMILY PORTFOLIO DATA
   Edit any field below in VS Code; the website updates automatically.
   ========================================================================== */
window.BIODATA_CONFIG = {
  // Optional 4-digit passcode lock for sharing privately with families.
  // Set enabled: true whenever you want to require a passcode before viewing.
  privacyLock: {
    enabled: false,
    passcode: "1412"
  },

  personal: {
    fullName: "Jay Sanjaykumar Trivedi",
    displayName: "Jay Trivedi",
    subtitle: "Solution Consultant at UKG · B.Tech Computer Science",
    intro:
      "Grounded in traditional Gujarati family values and driven by a modern career in enterprise SaaS consulting. Currently working as a Solution Consultant at UKG in Pune while remaining deeply connected to family roots in Mehsana and Siddhpur, Gujarat.",
    dob: "14th December, 2004",
    dobISO: "2004-12-14",
    height: "5' 11\"",
    weight: "70 kg",
    motherTongue: "Gujarati",
    gotra: "Kashyap",
    community: "Brahmin (Audichya)",
    nativePlace: "Siddhpur, Gujarat",
    familyHome: "Mehsana, Gujarat",
    workLocation: "Pune, Maharashtra",
    education: "Bachelor of Technology (B.Tech.) — Computer Science Engineering",
    college: "Symbiosis Institute of Technology, Pune",
    occupation: "Solution Consultant at UKG (MNC)",
    lifestyleNote:
      "Balanced, family-oriented lifestyle with a love for home cooking, exploring new destinations, playing cricket, and capturing candid photography.",
    hobbies: ["Cooking", "Travelling", "Cricket", "Photography"]
  },

  family: {
    intro:
      "A close-knit, well-educated Gujarati Brahmin family originally from Siddhpur and settled in Mehsana, Gujarat, valuing warmth, integrity, and mutual respect.",
    members: [
      {
        relation: "Father",
        name: "Sanjaykumar Induprasad Trivedi",
        detail: "Working at ONGC, Mehsana",
        phone: "+91 9428008814"
      },
      {
        relation: "Mother",
        name: "Amiben Sanjaykumar Trivedi",
        detail: "Homemaker",
        phone: ""
      },
      {
        relation: "Elder Brother",
        name: "Parth Trivedi",
        detail: "Maintenance Engineer at Valo (Canada)",
        phone: ""
      },
      {
        relation: "Native & Residence",
        name: "Siddhpur & Mehsana, Gujarat",
        detail: "20, Nilkanth Bunglows, Nagalpur, Mehsana - 384002, Gujarat, India",
        phone: ""
      }
    ]
  },

  kundali: {
    note: "Complete Janma Kundali / birth chart PDF or image can be shared directly with elders upon request.",
    // Optional: Place kundali.pdf or kundali.jpg inside assets/docs/ and set path below:
    documentUrl: "",
    particulars: [
      { label: "Date of Birth", value: "14th December, 2004" },
      { label: "Gotra", value: "Kashyap" },
      { label: "Mother Tongue", value: "Gujarati" },
      { label: "Native Place", value: "Siddhpur, Gujarat" },
      { label: "Birth Time", value: "Available on Request" },
      { label: "Birth Place", value: "Gujarat, India" },
      { label: "Rashi / Nakshatra", value: "Available on Request" },
      { label: "Manglik Status", value: "Available on Request" }
    ],
    // 12 Houses (1 = Ascendant / Lagna top diamond, counter-clockwise)
    houses: {
      1: "Lagna",
      2: "II",
      3: "III",
      4: "IV",
      5: "V",
      6: "VI",
      7: "VII",
      8: "VIII",
      9: "IX",
      10: "X",
      11: "XI",
      12: "XII"
    }
  },

  // Photo Album (Supports Slideshow + Grid + Lightbox)
  // To add 2-3 more photos (to make 7-8 total), drop photo6.jpg, photo7.jpg, photo8.jpg
  // into assets/photos/ and uncomment the entries below!
  photos: [
    {
      src: "assets/photos/photo1.jpg",
      category: "traditional",
      caption: "Traditional Kurta & Stole · Festive Celebration"
    },
    {
      src: "assets/photos/photo2.jpg",
      category: "traditional",
      caption: "Festive Yellow Kurta · Family Home, Mehsana"
    },
    {
      src: "assets/photos/photo3.jpg",
      category: "lifestyle",
      caption: "Smart Casual Portrait · Pune"
    },
    {
      src: "assets/photos/photo4.jpg",
      category: "lifestyle",
      caption: "Casual Olive Shirt · Everyday Style"
    },
    {
      src: "assets/photos/photo5.jpg",
      category: "lifestyle",
      caption: "Fitness & Active Lifestyle"
    }
    // { src: "assets/photos/photo6.jpg", category: "traditional", caption: "Family Celebration" },
    // { src: "assets/photos/photo7.jpg", category: "lifestyle", caption: "Travel & Outdoors" },
    // { src: "assets/photos/photo8.jpg", category: "lifestyle", caption: "Weekend Candid" }
  ],

  contacts: [
    {
      role: "Personal Contact",
      person: "Jay Trivedi",
      detail: "+91 9427680299",
      phoneRaw: "919427680299",
      copyValue: "+91 9427680299"
    },
    {
      role: "Father's Contact",
      person: "Sanjaykumar Induprasad Trivedi",
      detail: "+91 9428008814",
      phoneRaw: "919428008814",
      copyValue: "+91 9428008814"
    },
    {
      role: "Email Address",
      person: "Direct Correspondence",
      detail: "jayustrivedi1214@gmail.com",
      email: "jayustrivedi1214@gmail.com",
      copyValue: "jayustrivedi1214@gmail.com"
    },
    {
      role: "Family Residence",
      person: "Mehsana, Gujarat",
      detail: "20, Nilkanth Bunglows, Nagalpur, Mehsana - 384002, Gujarat, India",
      copyValue: "20, Nilkanth Bunglows, Nagalpur, Mehsana - 384002, Gujarat, India"
    }
  ]
};
