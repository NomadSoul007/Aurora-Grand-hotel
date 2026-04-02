
const ROOMS = [
  {
    id:"aurora-signature-suite",
    name:"Aurora Signature Suite",
    type:"suite",
    price:420,
    oldPrice:480,
    size:"82 m²",
    guests:"2 adults",
    beds:"King bed",
    image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
    gallery:[
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505693536291-4d7e5b0832a2?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80"
    ],
    badges:["Best Seller","City View"],
    short:"Our flagship suite with private lounge corner, marble bath and premium skyline framing.",
    description:"Aurora Signature Suite is built as the hotel’s statement stay: layered textures, oversized windows, warm lighting, a sculpted lounge area and a marble bathroom designed to feel cinematic at night and calm during the day.",
    features:["Butler-ready service","Marble bathroom","Breakfast included","Late checkout"],
    featured:true
  },
  {
    id:"skyline-premium-king",
    name:"Skyline Premium King",
    type:"king",
    price:280,
    oldPrice:320,
    size:"48 m²",
    guests:"2 adults",
    beds:"King bed",
    image:"https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&w=1400&q=80",
    gallery:[
      "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80"
    ],
    badges:["Popular"],
    short:"A polished business-luxury room with warm gold accents and a panoramic glass line.",
    description:"Skyline Premium King balances executive comfort with a boutique-luxury mood. Ideal for short business stays, quiet weekends or a clean premium city escape.",
    features:["Panoramic view","Smart lighting","Rain shower","Concierge access"],
    featured:true
  },
  {
    id:"emerald-deluxe-twin",
    name:"Emerald Deluxe Twin",
    type:"twin",
    price:245,
    oldPrice:285,
    size:"44 m²",
    guests:"2 adults",
    beds:"2 twin beds",
    image:"https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=80",
    gallery:[
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80"
    ],
    badges:["Flexible"],
    short:"Refined twin setup for travel partners who still want a premium full-hotel feel.",
    description:"Emerald Deluxe Twin keeps the same materials and lighting language as our premium rooms, but introduces a flexible twin layout for guests traveling together.",
    features:["Twin layout","Work desk","Premium linen","Tea & coffee set"],
    featured:true
  },
  {
    id:"royal-penthouse-reserve",
    name:"Royal Penthouse Reserve",
    type:"penthouse",
    price:790,
    oldPrice:920,
    size:"142 m²",
    guests:"4 adults",
    beds:"2 king beds",
    image:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
    gallery:[
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1505693536291-4d7e5b0832a2?auto=format&fit=crop&w=1400&q=80"
    ],
    badges:["Private Floor","Ultra Luxury"],
    short:"Top-floor statement stay with separate living room, dining space and dramatic night views.",
    description:"Royal Penthouse Reserve is the hotel’s highest tier. It includes expanded living zones, a dining corner, multiple sleep areas and a more private arrival flow.",
    features:["Private floor access","Dining zone","Deep soaking tub","Priority transfer"],
    featured:false
  },
  {
    id:"terrace-junior-suite",
    name:"Terrace Junior Suite",
    type:"suite",
    price:360,
    oldPrice:410,
    size:"64 m²",
    guests:"2 adults",
    beds:"King bed",
    image:"https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=80",
    gallery:[
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80"
    ],
    badges:["Terrace"],
    short:"A softer suite experience with an elegant indoor-outdoor transition and lounge-ready terrace.",
    description:"Terrace Junior Suite is made for slower mornings, warm light and evening city air. The plan gives you more breathing room without stepping up into penthouse pricing.",
    features:["Private terrace","Lounge chair","Breakfast included","Mood lighting"],
    featured:false
  },
  {
    id:"executive-business-room",
    name:"Executive Business Room",
    type:"business",
    price:220,
    oldPrice:255,
    size:"38 m²",
    guests:"2 adults",
    beds:"Queen bed",
    image:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80",
    gallery:[
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&w=1400&q=80"
    ],
    badges:["Business"],
    short:"Compact, elegant and efficient — for short stays that still need presence and comfort.",
    description:"Executive Business Room keeps everything sharpened: clean desk area, quiet tones, efficient storage and just enough luxury to feel premium without excess.",
    features:["Fast Wi-Fi","Work desk","Espresso setup","Airport shuttle option"],
    featured:false
  }
];

const GALLERY_ITEMS = [
  {
    title:"Arrival Lobby",
    image:"https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=80",
    text:"Layered stone textures, soft warm light and a calm high-end arrival sequence."
  },
  {
    title:"Infinity Terrace",
    image:"https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80",
    text:"Sunset seating, premium service and a skyline-forward exterior mood."
  },
  {
    title:"Private Dining",
    image:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
    text:"Intimate tables, curated dishes and refined gold-bronze lighting."
  },
  {
    title:"Suite Lounge",
    image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
    text:"Statement suite styling with lounge-first layout planning."
  },
  {
    title:"Spa Ritual Room",
    image:"https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1400&q=80",
    text:"Quiet recovery zone with low light, warm stone and premium wellness flow."
  },
  {
    title:"Evening Exterior",
    image:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
    text:"The hotel at night: restrained luxury rather than loud spectacle."
  }
];
