export const siteContent = {
  meta: {
    title: "Power House GYM - Turn Commitment Into Visible Transformation",
    description: "Serious training backed by expert coaching. Structured programs that fit your schedule and deliver measurable results — no hype, just discipline and progress.",
  },
  
  hero: {
    eyebrow: "POWER HOUSE GYM",
    headline: "Turn Commitment Into Visible Transformation",
    subtext: "Serious training backed by expert coaching. Structured programs that fit your schedule and deliver measurable results — no hype, just discipline and progress.",
    cta: "START YOUR TRANSFORMATION — MESSAGE US ON WHATSAPP",
    ctaUrl: "https://wa.me/", // Placeholder - no contact info provided
  },
  
  memberships: {
    sectionLabel: "MEMBERSHIP OPTIONS",
    headline: "Choose Your Path",
    subtext: "Flexible access plans designed around your commitment level. Every membership includes full facility access and complimentary orientation.",
    
    plans: [
      {
        id: "drop-in",
        name: "Drop-In Access",
        price: "$25",
        period: "session",
        description: "Perfect for testing the waters. Full facility access, no commitment required.",
        features: [
          "Single-session access",
          "All equipment included",
          "Valid for one day",
        ],
        icon: "dumbbell",
        featured: false,
      },
      {
        id: "monthly",
        name: "Monthly Membership",
        price: "$89",
        period: "month",
        description: "Unlimited access for serious progress. Cancel anytime with 30 days notice.",
        features: [
          "Unlimited facility access",
          "All group classes included",
          "Member workout programs",
          "Complimentary orientation",
        ],
        icon: "trending-up",
        featured: true,
        badge: "MOST POPULAR",
      },
      {
        id: "annual",
        name: "Annual Membership",
        price: "$899",
        period: "year",
        savings: "Save $169",
        description: "Maximum commitment, maximum value. Two months free when you pay annually.",
        features: [
          "Everything in Monthly",
          "Priority class booking",
          "Quarterly fitness assessment",
          "Guest pass (2 per year)",
        ],
        icon: "award",
        featured: false,
      },
    ],
    
    ctaText: "Not sure which plan fits? Message us for a personalized recommendation.",
    ctaButton: "DISCUSS MEMBERSHIP OPTIONS",
  },
  
  programs: {
    sectionLabel: "TRAINING PROGRAMS",
    headline: "Expert Coaching, Measurable Progress",
    subtext: "Structured training designed around your goals. Whether you need accountability or advanced programming, our coaches deliver results.",
    
    offerings: [
      {
        id: "personal-training",
        icon: "user",
        name: "Personal Training",
        description: "One-on-one coaching tailored to your fitness level and objectives. Your trainer builds a custom program, tracks your progress, and adjusts based on results — not guesswork.",
        features: [
          "Individualized workout programming",
          "Form correction and technique coaching",
          "Nutrition guidance and accountability",
          "Progress tracking and regular assessments",
        ],
        pricing: "Starting at $65 per session",
        cta: "INQUIRE ABOUT TRAINING",
      },
      {
        id: "group-classes",
        icon: "users",
        name: "Group Fitness Classes",
        description: "High-energy sessions led by certified instructors. Structured workouts that push your limits while building community. All fitness levels welcome.",
        classTypes: [
          "Strength Training — build muscle, increase power",
          "HIIT — maximum calorie burn, minimal time",
          "Conditioning — improve endurance and stamina",
          "Mobility & Recovery — prevent injury, enhance performance",
        ],
        pricing: "Included with membership",
        cta: "VIEW CLASS SCHEDULE",
      },
    ],
  },
  
  facility: {
    sectionLabel: "FACILITY HIGHLIGHTS",
    headline: "Built For Performance",
    subtext: "Over 12,000 square feet of professional-grade equipment and dedicated training zones. Every detail designed to help you train effectively.",
    
    highlights: [
      {
        icon: "dumbbell",
        name: "Free Weight Zone",
        description: "Full rack of dumbbells (5–120 lbs), Olympic platforms, competition barbells, and dedicated deadlift area.",
      },
      {
        icon: "zap",
        name: "Cardio Suite",
        description: "Treadmills, rowers, bikes, and assault bikes — all commercial-grade with entertainment consoles.",
      },
      {
        icon: "target",
        name: "Functional Training Area",
        description: "Turf zone with sleds, battle ropes, plyo boxes, and TRX stations for dynamic movement work.",
      },
      {
        icon: "users",
        name: "Group Class Studio",
        description: "Dedicated 2,000 sq ft studio with professional sound system and mirrored walls.",
      },
      {
        icon: "lock",
        name: "Private Changing Rooms",
        description: "Clean, spacious locker rooms with showers, towel service, and secure storage.",
      },
      {
        icon: "clock",
        name: "Extended Hours",
        description: "Open 5 AM – 11 PM weekdays, 6 AM – 10 PM weekends. Train on your schedule.",
      },
    ],
  },
  
  schedule: {
    sectionLabel: "CLASS SCHEDULE",
    headline: "Drop In. Push Hard. See Results.",
    subtext: "All classes are included with membership. Reserve your spot through our member portal or just show up — we'll make room.",
    
    note: "Sample weekly schedule. Classes rotate seasonally to keep training fresh and progressive.",
    
    weekSchedule: [
      {
        day: "Monday",
        classes: [
          { time: "6:00 AM", name: "Strength Foundations", instructor: "Coach Mike" },
          { time: "12:00 PM", name: "HIIT Blast", instructor: "Coach Sarah" },
          { time: "6:30 PM", name: "Power Hour", instructor: "Coach Alex" },
        ],
      },
      {
        day: "Wednesday",
        classes: [
          { time: "6:00 AM", name: "Conditioning", instructor: "Coach Jordan" },
          { time: "12:00 PM", name: "Functional Fitness", instructor: "Coach Mike" },
          { time: "6:30 PM", name: "Strength & Conditioning", instructor: "Coach Sarah" },
        ],
      },
      {
        day: "Friday",
        classes: [
          { time: "6:00 AM", name: "HIIT Blast", instructor: "Coach Alex" },
          { time: "12:00 PM", name: "Mobility & Recovery", instructor: "Coach Jordan" },
          { time: "6:30 PM", name: "Strength Foundations", instructor: "Coach Mike" },
        ],
      },
      {
        day: "Saturday",
        classes: [
          { time: "8:00 AM", name: "Saturday Sweat", instructor: "Coach Sarah" },
          { time: "10:00 AM", name: "Open Gym (Coached)", instructor: "Coach Alex" },
        ],
      },
    ],
  },
  
  transformation: {
    sectionLabel: "REAL RESULTS",
    headline: "Transformation Happens With Consistency",
    story: {
      name: "Jordan M.",
      duration: "8-Month Member",
      quote: "I tried three different gyms before finding Power House. The difference? Actual coaching, not just access to equipment. My trainer didn't let me hide — every session had a purpose, every week built on the last. Down 32 pounds, up two belt notches in strength. Finally feel like I know what I'm doing.",
      results: [
        { metric: "32 lbs", label: "Lost" },
        { metric: "45 lbs", label: "Added to Bench" },
        { metric: "8", label: "Months" },
      ],
    },
    cta: "YOUR TRANSFORMATION STARTS HERE",
  },
  
  footer: {
    tagline: "Serious training. Real results.",
    
    contact: {
      heading: "Get In Touch",
      items: [
        { icon: "map-pin", text: "Visit us for a facility tour" },
        { icon: "message-circle", text: "Message us on WhatsApp" },
        { icon: "mail", text: "Questions? We respond within 24 hours" },
      ],
    },
    
    hours: {
      heading: "Gym Hours",
      schedule: [
        { days: "Monday – Friday", hours: "5:00 AM – 11:00 PM" },
        { days: "Saturday – Sunday", hours: "6:00 AM – 10:00 PM" },
        { days: "Holidays", hours: "7:00 AM – 7:00 PM" },
      ],
    },
    
    social: {
      heading: "Follow Our Journey",
      platforms: [
        { name: "Instagram", icon: "instagram", url: "#" },
        { name: "Facebook", icon: "facebook", url: "#" },
        { name: "YouTube", icon: "youtube", url: "#" },
      ],
    },
    
    legal: "© 2024 Power House GYM. All rights reserved.",
  },
} as const;

export type SiteContent = typeof siteContent;
