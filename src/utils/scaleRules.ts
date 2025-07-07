export interface ScaleRule {
  name: string;
  intervals: number[]; // Intervalos em semitons
  description: string;
}

export interface ScalePattern {
  root: string;
  scale: string;
  notes: string[];
}

// Regras das escalas mais comuns
export const SCALE_RULES: Record<string, ScaleRule> = {
  // Modos Gregos (7 modos da escala maior)
  ionian: {
    name: "Jônio (Maior)",
    intervals: [2, 2, 1, 2, 2, 2, 1], // tom-tom-semitom-tom-tom-tom-semitom
    description: "Modo jônio - escala maior natural"
  },
  dorian: {
    name: "Dórico",
    intervals: [2, 1, 2, 2, 2, 1, 2], // tom-semitom-tom-tom-tom-semitom-tom
    description: "Modo dórico - escala menor com 6ª maior"
  },
  phrygian: {
    name: "Frígio",
    intervals: [1, 2, 2, 2, 1, 2, 2], // semitom-tom-tom-tom-semitom-tom-tom
    description: "Modo frígio - escala menor com 2ª menor"
  },
  lydian: {
    name: "Lídio",
    intervals: [2, 2, 2, 1, 2, 2, 1], // tom-tom-tom-semitom-tom-tom-semitom
    description: "Modo lídio - escala maior com 4ª aumentada"
  },
  mixolydian: {
    name: "Mixolídio",
    intervals: [2, 2, 1, 2, 2, 1, 2], // tom-tom-semitom-tom-tom-semitom-tom
    description: "Modo mixolídio - escala maior com 7ª menor"
  },
  aeolian: {
    name: "Eólio (Menor Natural)",
    intervals: [2, 1, 2, 2, 1, 2, 2], // tom-semitom-tom-tom-semitom-tom-tom
    description: "Modo eólio - escala menor natural"
  },
  locrian: {
    name: "Lócrio",
    intervals: [1, 2, 2, 1, 2, 2, 2], // semitom-tom-tom-semitom-tom-tom-tom
    description: "Modo lócrio - escala diminuta com 5ª diminuta"
  },

  // Escalas menores especiais
  harmonicMinor: {
    name: "Menor Harmônica",
    intervals: [2, 1, 2, 2, 1, 3, 1], // tom-semitom-tom-tom-semitom-tom-e-meio-semitom
    description: "Escala menor harmônica"
  },
  melodicMinor: {
    name: "Menor Melódica",
    intervals: [2, 1, 2, 2, 2, 2, 1], // tom-semitom-tom-tom-tom-tom-semitom
    description: "Escala menor melódica (ascendente)"
  },

  // Escalas pentatônicas
  pentatonicMajor: {
    name: "Pentatônica Maior",
    intervals: [2, 2, 3, 2, 3], // tom-tom-tom-e-meio-tom-tom-e-meio
    description: "Escala pentatônica maior"
  },
  pentatonicMinor: {
    name: "Pentatônica Menor",
    intervals: [3, 2, 2, 3, 2], // tom-e-meio-tom-tom-tom-e-meio-tom
    description: "Escala pentatônica menor"
  },

  // Escala blues
  blues: {
    name: "Blues",
    intervals: [3, 2, 1, 1, 3, 2], // tom-e-meio-tom-semitom-semitom-tom-e-meio-tom
    description: "Escala blues"
  },

  // Aliases para compatibilidade
  major: {
    name: "Maior",
    intervals: [2, 2, 1, 2, 2, 2, 1], // tom-tom-semitom-tom-tom-tom-semitom
    description: "Escala maior natural (modo jônio)"
  },
  minor: {
    name: "Menor Natural",
    intervals: [2, 1, 2, 2, 1, 2, 2], // tom-semitom-tom-tom-semitom-tom-tom
    description: "Escala menor natural (modo eólio)"
  }
};

// Notas da escala cromática
export const CHROMATIC_NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

// Função para gerar uma escala a partir de uma nota raiz e uma regra
export function generateScale(rootNote: string, scaleRule: ScaleRule): string[] {
  const notes: string[] = [];
  let currentIndex = CHROMATIC_NOTES.indexOf(rootNote.toUpperCase());
  
  if (currentIndex === -1) {
    throw new Error(`Nota raiz inválida: ${rootNote}`);
  }
  
  notes.push(CHROMATIC_NOTES[currentIndex]);
  
  for (const interval of scaleRule.intervals) {
    currentIndex = (currentIndex + interval) % 12;
    notes.push(CHROMATIC_NOTES[currentIndex]);
  }
  
  return notes;
}

// Função para obter todas as escalas possíveis
export function getAllScales(): ScalePattern[] {
  const scales: ScalePattern[] = [];
  
  for (const note of CHROMATIC_NOTES) {
    for (const [scaleKey, scaleRule] of Object.entries(SCALE_RULES)) {
      try {
        const scaleNotes = generateScale(note, scaleRule);
        scales.push({
          root: note,
          scale: scaleRule.name,
          notes: scaleNotes
        });
      } catch (error) {
        console.error(`Erro ao gerar escala ${scaleRule.name} em ${note}:`, error);
      }
    }
  }
  
  return scales;
}

// Função para encontrar escalas que contêm uma nota específica
export function findScalesWithNote(note: string): ScalePattern[] {
  return getAllScales().filter(scale => 
    scale.notes.includes(note.toUpperCase())
  );
} 