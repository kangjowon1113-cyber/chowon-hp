/** Wrap a phrase as [[phrase]] to give it a highlighter mark. */
export const profileHighlight = {
  /** Highlighter ink; the last two hex digits set its transparency. */
  color: "#39FF1499",
} as const;

export const profileBio = [
  "I’m an HCI researcher based in Seoul. I study [[how AI tools shape what people come to value]], and [[how design can help them keep exploring what matters to them]].",
  "Many AI tools quietly define what is desirable for people who are still figuring out what they want, from young adults exploring love, identity, and career to teams in workplaces where new AI tools are changing what good work looks like. A dating app, a career coach, or a mock interview tool each comes with its own idea of success, and people can start to take it on as their own. I’m interested in [[alternative use]], when people use these tools for purposes they weren’t designed for, and how it can open up room for people to explore their own values.",
  "Beyond the screen, I find balance in music, experimenting in the kitchen, and collecting new perspectives through traveling the world.",
] as const;

/** Preserve the original candy-pop background and text color pairs. */
export const profileTags = [
  { label: "#Human_AI_Interaction", textColor: "#98FF98", bgColor: "#FF1493" },
  { label: "#Human_Values", textColor: "#FF69B4", bgColor: "#98FF98" },
  { label: "#Human_Agency", textColor: "#FF8C00", bgColor: "#E6B6FF" },
  { label: "#Alternative_Use", textColor: "#FF1493", bgColor: "#FFF700" },
  { label: "#Participatory_Design", textColor: "#E6E6FA", bgColor: "#FF6B35" },
  { label: "#Interaction_Design", textColor: "#FFF700", bgColor: "#BA55D3" },
] as const;
