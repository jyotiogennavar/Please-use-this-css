export const openings = [
  "The harbor woke before dawn, nets drying on rails while gulls argued over the last of the tide.",
  "Every archive has a smell—dust, glue, and the faint iron of ink that outlived the hands that set it.",
  "Heat held in the plaza long after sunset, as if the stone had learned to remember the day.",
  "She traced the margin notes first, because scholars confess in the whitespace, not the chapter headings.",
  "Rain stitched the windows shut and turned the city into a sequence of soft gray paragraphs.",
  "The letter arrived without a stamp, folded twice, the capital W pressed so hard it nearly tore through.",
  "Light through the clerestory fell in bands across the manuscript, each line of text suddenly a runway.",
  "We learned to read the river by its sound: shallow chatter over gravel, then the deep vowel of the bend.",
] as const;

export type OpeningText = (typeof openings)[number];