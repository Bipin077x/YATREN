// ── My Trips Config ──────────────────────────────────────────────────────────

export type TripStatus = "planning" | "upcoming" | "ongoing" | "completed"

export interface TripDay {
  day: number
  label: string
  place: string
  emoji: string
  color: string
  activities: { icon: string; label: string }[]
}

export interface SavedPlace {
  id: string
  name: string
  district: string
  rating: number
  emoji: string
  saved: boolean
}

export interface TravelEssential {
  id: string
  icon: string
  label: string
  sublabel: string
  status: "confirmed" | "pending" | "processing"
}

export interface QuickAction {
  id: string
  icon: string
  label: string
  description: string
  accent: string
}

// ── Featured Trip ─────────────────────────────────────────────────────────────

export const FEATURED_TRIP = {
  id: "jh-escape-001",
  name: "My Jharkhand Escape",
  emoji: "\u{1F33F}",
  duration: "3 Days \u2022 2 Nights",
  dates: "12\u201314 October",
  travelers: "2 Travelers",
  budget: "\u20B98,500 Estimated",
  eco: "Eco-friendly Trip",
  progress: 75,
  status: "planning" as TripStatus,
  route: ["Ranchi", "Hundru Falls", "Dassam Falls", "Netarhat"],
}

// ── Trip Timeline ─────────────────────────────────────────────────────────────

export const TRIP_TIMELINE: TripDay[] = [
  {
    day: 1,
    label: "Day 1",
    place: "Ranchi",
    emoji: "\u{1F3D9}\uFE0F",
    color: "#245c3a",
    activities: [
      { icon: "\u{1F3E8}", label: "Stay" },
      { icon: "\u{1F30A}", label: "Hundru Falls" },
      { icon: "\u{1F35B}", label: "Local Food" },
    ],
  },
  {
    day: 2,
    label: "Day 2",
    place: "Dassam Falls",
    emoji: "\u{1F30A}",
    color: "#3d7a55",
    activities: [
      { icon: "\u{1F30A}", label: "Waterfall" },
      { icon: "\u{1F97E}", label: "Nature Trail" },
      { icon: "\u{1F3D8}\uFE0F", label: "Local Experience" },
    ],
  },
  {
    day: 3,
    label: "Day 3",
    place: "Netarhat",
    emoji: "\u{1F333}",
    color: "#c4a35a",
    activities: [
      { icon: "\u{1F333}", label: "Forest" },
      { icon: "\u{1F304}", label: "Sunset Point" },
      { icon: "\u{1F6CD}\uFE0F", label: "Local Crafts" },
    ],
  },
]

// ── Saved Places ──────────────────────────────────────────────────────────────

export const SAVED_PLACES: SavedPlace[] = [
  { id: "hundru", name: "Hundru Falls", district: "Ranchi", rating: 4.8, emoji: "\u{1F30A}", saved: true },
  { id: "netarhat", name: "Netarhat", district: "Latehar", rating: 4.7, emoji: "\u{1F333}", saved: true },
  { id: "tribal-craft", name: "Tribal Craft Experience", district: "Khunti", rating: 4.9, emoji: "\u{1F3A8}", saved: true },
]

// ── Quick Actions ─────────────────────────────────────────────────────────────

export const QUICK_ACTIONS: QuickAction[] = [
  { id: "add-destination", icon: "\u2795", label: "Add Destination", description: "Add another location to the itinerary", accent: "#245c3a" },
  { id: "edit-trip", icon: "\u270F\uFE0F", label: "Edit Trip", description: "Modify dates, destinations, budget", accent: "#3d7a55" },
  { id: "view-route", icon: "\u{1F5FA}\uFE0F", label: "View Route", description: "Open complete route on GIS map", accent: "#5a4538" },
  { id: "ai-optimize", icon: "\u{1F916}", label: "Optimize with AI", description: "AI analyzes and improves itinerary", accent: "#c4a35a" },
]

// ── Travel Essentials ─────────────────────────────────────────────────────────

export const TRAVEL_ESSENTIALS: TravelEssential[] = [
  { id: "homestay", icon: "\u{1F3E1}", label: "Homestay Booking", sublabel: "Netarhat Sunrise Lodge", status: "confirmed" },
  { id: "experience", icon: "\u{1F39F}\uFE0F", label: "Experience Booking", sublabel: "Tribal Craft Workshop", status: "pending" },
  { id: "marketplace", icon: "\u{1F6CD}\uFE0F", label: "Marketplace Orders", sublabel: "2 items ordered", status: "processing" },
  { id: "documents", icon: "\u{1F4C4}", label: "Saved Documents", sublabel: "Permits & travel notes", status: "confirmed" },
]