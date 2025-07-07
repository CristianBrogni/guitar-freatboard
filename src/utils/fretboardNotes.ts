// Notas padrão de cada corda da guitarra (6ª para 1ª corda)
// Índice 0 = 1ª corda (mais aguda - E), Índice 5 = 6ª corda (mais grave - E)
// Ordem visual: de cima para baixo = 1ª, 2ª, 3ª, 4ª, 5ª, 6ª corda
export const STRING_TUNINGS = ["E", "B", "G", "D", "A", "E"];

// Notas da escala cromática
export const CHROMATIC_NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

// Interface para posição de nota no fretboard
export interface FretboardNote {
  string: number; // 0-5 (6ª corda = 0, 1ª corda = 5)
  fret: number;   // 0-12 (0 = corda solta)
  note: string;
}

// Função para obter a nota em uma posição específica do fretboard
export function getNoteAtPosition(stringIndex: number, fret: number): string {
  const openNote = STRING_TUNINGS[stringIndex];
  const openNoteIndex = CHROMATIC_NOTES.indexOf(openNote);
  const noteIndex = (openNoteIndex + fret) % 12;
  return CHROMATIC_NOTES[noteIndex];
}

// Função para gerar todas as notas do fretboard
export function generateFretboardNotes(numFrets: number = 12): FretboardNote[] {
  const notes: FretboardNote[] = [];
  
  for (let stringIndex = 0; stringIndex < STRING_TUNINGS.length; stringIndex++) {
    for (let fret = 0; fret <= numFrets; fret++) {
      notes.push({
        string: stringIndex,
        fret: fret,
        note: getNoteAtPosition(stringIndex, fret)
      });
    }
  }
  
  return notes;
}

// Função para encontrar todas as posições de uma nota específica no fretboard
export function findNotePositions(note: string, numFrets: number = 12): FretboardNote[] {
  const allNotes = generateFretboardNotes(numFrets);
  return allNotes.filter(n => n.note === note.toUpperCase());
}

// Função para encontrar todas as posições das notas de uma escala no fretboard
export function findScalePositions(scaleNotes: string[], numFrets: number = 12): FretboardNote[] {
  const allNotes = generateFretboardNotes(numFrets);
  return allNotes.filter(n => scaleNotes.includes(n.note));
}

// Função para obter as coordenadas de uma posição no fretboard (para SVG)
export function getFretboardCoordinates(stringIndex: number, fret: number): { x: number, y: number } {
  const STRING_SPACING = 30;
  const FRET_SPACING = 60;
  const START_X = 30;
  const START_Y = 30;
  
  // Para corda solta (fret 0), posicionar no início
  // Para outros trastes, posicionar no meio do espaço entre trastes
  // Ajustando para que as notas apareçam na posição correta
  const x = fret === 0 
    ? START_X 
    : START_X + (fret - 0.5) * FRET_SPACING;
  
  return {
    x: x,
    y: START_Y + stringIndex * STRING_SPACING
  };
}

// Função para testar o mapeamento (para debug)
export function testNoteMapping() {
  console.log("Testando mapeamento da nota B:");
  
  // Verificar nota B na 2ª corda (string 1, índice 1)
  console.log("2ª corda (string 1), fret 0:", getNoteAtPosition(1, 0)); // Deve ser B
  console.log("2ª corda (string 1), fret 2:", getNoteAtPosition(1, 2)); // Deve ser C#
  
  // Verificar nota B na 5ª corda (string 4, índice 4)
  console.log("5ª corda (string 4), fret 2:", getNoteAtPosition(4, 2)); // Deve ser B
  
  console.log("Posições da nota B:", findNotePositions("B", 12));
  
  // Verificar todas as posições da nota B
  const bPositions = findNotePositions("B", 12);
  bPositions.forEach(pos => {
    const cordaNum = pos.string + 1;
    const cordaNome = cordaNum === 1 ? "1ª (E agudo)" : 
                     cordaNum === 2 ? "2ª (B)" : 
                     cordaNum === 3 ? "3ª (G)" : 
                     cordaNum === 4 ? "4ª (D)" : 
                     cordaNum === 5 ? "5ª (A)" : "6ª (E grave)";
    console.log(`B na ${cordaNome}, traste ${pos.fret}`);
  });
} 