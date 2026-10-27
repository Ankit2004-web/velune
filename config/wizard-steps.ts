export const wizardSteps = [
  { id: "recipient", label: "Recipient", href: "/create?step=recipient" },
  { id: "theme", label: "Theme", href: "/create?step=theme" },
  { id: "party", label: "Party scene", href: "/create?step=party" },
  { id: "memories", label: "Memories", href: "/create?step=memories" },
  { id: "message", label: "Message", href: "/create?step=message" },
  { id: "audio", label: "Audio", href: "/create?step=audio" },
  { id: "interactions", label: "Surprises", href: "/create?step=interactions" },
  { id: "privacy", label: "Privacy", href: "/create?step=privacy" },
  { id: "preview", label: "Preview & pay", href: "/create?step=preview" },
  { id: "delivery", label: "Delivery", href: "/create?step=delivery" },
] as const;
