export interface Plate {
  src: string;
  alt: string;
  detail: string;
}

export interface Project {
  id: string;
  name: string;
  field: string;
  kind: string;
  question: string;
  approach: string;
  plates: Plate[];
}

function plate(file: string, alt: string, detail: string): Plate {
  return { src: "/work/" + file, alt, detail };
}

export const vespaRender = plate(
  "vespa-mechanica.webp",
  "Mechanical wasp with iridescent wings, polished black armor and a translucent orange shell",
  "Translucent orange panels leave the mechanism visible beneath the stripes.",
);
export const vespaDrawing = plate(
  "vespa-drawing.webp",
  "Technical line study of the mechanical wasp with fine black contours and orange accents",
  "The line drawing isolates the wing veins and the tiny connections between hard surfaces.",
);

export const projects: Project[] = [
  {
    id: "exoskeletons",
    name: "Emergent Exoskeletons",
    field: "Material design",
    kind: "Apparel concept",
    question: "What would it feel like to wear a nest?",
    approach:
      "I took the open cells of a paper nest and changed their scale. Close together they read as knit. Pulled apart and layered over the shoulders, the same cells form a protective shell. These are garment studies, not manufactured pieces.",
    plates: [
      plate(
        "emergent-exoskeleton-coat.jpg",
        "A sculptural gray coat with porous layers forming a high collar",
        "Stacked layers hold the collar high and taper into the waist.",
      ),
      plate(
        "emergent-exoskeleton-material.jpg",
        "Close-up of gray fibrous material around hollow cells",
        "The starting rule for the series is a thick, fibrous edge around an open cell.",
      ),
      plate(
        "emergent-exoskeleton-knit.jpg",
        "Gray sweater with a porous layer running diagonally across the chest",
        "On a softer knit, the open cells run on a diagonal like a sash.",
      ),
      plate(
        "emergent-exoskeleton-shell.jpg",
        "Asymmetric wrap top formed from a layered cellular shell",
        "The wrap pushes the same geometry out from the shoulder.",
      ),
    ],
  },
  {
    id: "foundry",
    name: "The Diagram Foundry",
    field: "Information design",
    kind: "Process diagrams & software",
    question: "How do you draw the process of making a drawing?",
    approach:
      "I gave each step its own chamber. Pipes carry the eye from a pile of source material to a finished export. A second version uses the same sequence with a much tighter vocabulary of pixels and symbols.",
    plates: [
      plate(
        "diagram-foundry.jpg",
        "Illustrated production line with six connected chambers from intake to export",
        "The cutaway keeps every stage visible at once. Follow the pipe along the base.",
      ),
      plate(
        "idea-refinery.jpg",
        "A pixel-art refinery sorting and connecting ideas in six chambers",
        "Idea Refinery reduces the machinery to a pixel grid, with color tracking material through the system.",
      ),
    ],
  },
  {
    id: "ubsess",
    name: "UBSESS",
    field: "Product & interface design",
    kind: "Product ecosystem concept",
    question: "How could a collectible move between a screen and a wardrobe?",
    approach:
      "I used the capsule as a recurring shape across footwear, clothing and the collection interface. In this concept the community votes on new designs. The inventory screen then shows how a chosen piece could evolve.",
    plates: [
      plate(
        "ubsess-sandal-concept.jpg",
        "Sculpted pearlescent platform sandals",
        "The sole and upper share one soft, continuous profile.",
      ),
      plate(
        "ubsess-capsule-jacket.jpg",
        "Transparent jacket with violet and copper capsules attached to its sleeves",
        "Capsules appear as modules that follow the line of a sleeve.",
      ),
      plate(
        "ubsess-voting-dashboard.jpg",
        "Voting interface with three concepts displayed side by side",
        "A common card size makes the three silhouettes easy to compare.",
      ),
      plate(
        "ubsess-evolution-tree.jpg",
        "Branches connecting capsules in four collectible tiers",
        "A branching diagram makes rarity and progression visible together.",
      ),
      plate(
        "ubsess-inventory-vault.jpg",
        "Collection inventory and a chamber for combining items",
        "The inventory keeps the collection and the selected object's next state in the same view.",
      ),
      plate(
        "ubsess-biomorphic-luxury.jpg",
        "Silver mask and jewelry arranged in a panoramic campaign study",
        "A wide campaign study carries the pearlescent surface into the surrounding scene.",
      ),
    ],
  },
  {
    id: "torment",
    name: "Techno Torment",
    field: "Art direction",
    kind: "Album world concept",
    question: "Can a still image suggest the volume of a room?",
    approach:
      "The lone figure at the bar gives the viewer a place to stand. Red washes through the crowd and a cold strip of light marks the stage. The contrast pulls you from the quiet foreground into the noise.",
    plates: [
      plate(
        "album-world.jpg",
        "A lone cowboy at a bar looking toward a crowded crimson techno stage",
        "The bright stage is small in the frame. Everything else points toward it.",
      ),
    ],
  },
  {
    id: "capsule",
    name: "Idea Capsule",
    field: "Object design",
    kind: "Collectible concept",
    question: "If an idea were a physical specimen, what would its case reveal?",
    approach:
      "I separated the object into a clear outer vessel and a dense, luminous core. Enlarged details along the edge give the eye a second route through the object, like a page in a field guide.",
    plates: [
      plate(
        "idea-capsule.jpg",
        "A glowing violet capsule surrounded by small technical studies",
        "The dark field gives the transparent shell a readable edge.",
      ),
    ],
  },
  {
    id: "duck",
    name: "Build the Duck",
    field: "Interaction design",
    kind: "Puzzle interface study",
    question: "How little instruction does a puzzle need?",
    approach:
      "The outline teaches the player where each block belongs. A limited palette separates the beak, the body and the wing so the silhouette stays recognizable while the puzzle comes together.",
    plates: [
      plate(
        "interactive-puzzle.jpg",
        "Geometric pieces assembled into a pink duck in a puzzle interface",
        "Try this simplified study of the puzzle. Slide the pieces apart to see where the shapes overlap.",
      ),
    ],
  },
  {
    id: "echo",
    name: "UBY · Echo Diver",
    field: "Character design",
    kind: "Worldbuilding study",
    question: "Can one character sheet suggest a whole habitat?",
    approach:
      "I treated a diving suit like a biological specimen. The curves of the capsule repeat in the helmet and the body. A single cold light links the full figure to smaller studies of its equipment.",
    plates: [
      plate(
        "uby-capsule-dossier.jpg",
        "Futuristic diver suspended inside a teal specimen capsule",
        "The surrounding cutaways put the suit and its equipment on the same page.",
      ),
    ],
  },
  {
    id: "vespa",
    name: "Vespa Mechanica",
    field: "Creative code",
    kind: "Interactive concept · AI-assisted imagery",
    question: "Which details make a machine feel alive?",
    approach:
      "This study pairs two AI-generated views of the same imaginary wasp. Switch from the finished surfaces to the line drawing to see how the joints, wing veins and segmented shell fit together. The interactive blueprint breaks the wing mechanism down into three editable parts.",
    plates: [vespaRender, vespaDrawing],
  },
];

export const practices = [
  {
    title: "Diagrams & visual systems",
    example: "foundry",
    copy: "Give me a set of notes, a process or an unfamiliar machine. I’ll map the parts and connections, then turn the map into an annotated illustration, cutaway or interactive guide.",
  },
  {
    title: "Websites & prototypes",
    example: "ubsess",
    copy: "I design the screens and write the interactions that bring them to life. We can start with one tricky interaction or take a complete website from sketch to launch.",
  },
  {
    title: "Characters & artifacts",
    example: "echo",
    copy: "I build a visual language around an object or character, from the silhouette and materials to the details that carry across a series of collectible pieces.",
  },
  {
    title: "Art direction & print",
    example: "torment",
    copy: "I develop a visual world for a release or collection, then adapt the artwork to covers, posters, garments and digital placements.",
  },
];
