import './App.css'
import { useState } from 'react';
import { Fretboard } from './components/Freatboard';
import { NoteSelector } from './components/NoteSelector';
import { ScaleSelector } from './components/ScaleSelector';
import { generateScale, SCALE_RULES } from './utils/scaleRules';

function App() {
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [selectedScale, setSelectedScale] = useState<string | null>(null);
  const [selectedRoot, setSelectedRoot] = useState<string | null>(null);
  const [lastSelectionType, setLastSelectionType] = useState<'note' | 'scale' | null>(null);

  const handleNoteSelect = (note: string) => {
    const newNote = selectedNote === note ? null : note;
    setSelectedNote(newNote);
    
    if (newNote) {
      // Se selecionou uma nota, limpa a escala
      setSelectedScale(null);
      setSelectedRoot(null);
      setLastSelectionType('note');
    } else {
      setLastSelectionType(null);
    }
  };

  const handleScaleSelect = (scale: string | null, root: string | null) => {
    setSelectedScale(scale);
    setSelectedRoot(root);
    
    if (scale && root) {
      // Se selecionou uma escala, limpa a nota individual
      setSelectedNote(null);
      setLastSelectionType('scale');
    } else {
      setLastSelectionType(null);
    }
  };

  const handleClearAll = () => {
    setSelectedNote(null);
    setSelectedScale(null);
    setSelectedRoot(null);
    setLastSelectionType(null);
  };

  // Gerar notas da escala selecionada
  const getScaleNotes = () => {
    if (!selectedScale || !selectedRoot) return [];
    try {
      return generateScale(selectedRoot, SCALE_RULES[selectedScale]);
    } catch (error) {
      console.error("Erro ao gerar escala:", error);
      return [];
    }
  };

  const scaleNotes = getScaleNotes();

  // Determinar quais notas mostrar no fretboard baseado na prioridade
  const getFretboardNotes = () => {
    if (lastSelectionType === 'note' && selectedNote) {
      return { selectedNotes: [selectedNote], scaleNotes: [] };
    } else if (lastSelectionType === 'scale' && selectedScale && selectedRoot) {
      return { selectedNotes: [], scaleNotes: scaleNotes };
    }
    return { selectedNotes: [], scaleNotes: [] };
  };

  const fretboardNotes = getFretboardNotes();

  // Determinar o texto da notificação
  const getNotificationText = () => {
    if (lastSelectionType === 'note' && selectedNote) {
      return `Nota selecionada: ${selectedNote}`;
    } else if (lastSelectionType === 'scale' && selectedScale && selectedRoot) {
      return `Escala selecionada: ${selectedRoot} ${SCALE_RULES[selectedScale].name}`;
    } else {
      return "Nenhuma seleção";
    }
  };

  // Determinar a cor da notificação
  const getNotificationColor = () => {
    if (lastSelectionType === 'note') {
      return "#dc3545"; // Vermelho para nota
    } else if (lastSelectionType === 'scale') {
      return "#28a745"; // Verde para escala
    } else {
      return "#6c757d"; // Cinza para nenhuma seleção
    }
  };

  const hasSelection = lastSelectionType !== null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Teoria Musical</h1>

      {/* Indicador de seleção ativa - sempre visível */}
      <div style={{
        padding: "8px 16px",
        backgroundColor: getNotificationColor(),
        color: "white",
        borderRadius: "4px",
        marginBottom: "20px",
        fontWeight: "bold"
      }}>
        {getNotificationText()}
      </div>

      {/* Botão Limpar Seleção - sempre visível */}
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={handleClearAll}
          disabled={!hasSelection}
          style={{
            padding: "8px 16px",
            backgroundColor: hasSelection ? "#6c757d" : "#e9ecef",
            color: hasSelection ? "white" : "#6c757d",
            border: "none",
            borderRadius: "4px",
            cursor: hasSelection ? "pointer" : "not-allowed",
            fontSize: "14px",
            fontWeight: "bold"
          }}
        >
          Limpar Seleção
        </button>
      </div>
      
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", maxWidth: "800px" }}>
        <NoteSelector 
          selectedNote={selectedNote}
          onNoteSelect={handleNoteSelect}
        />
        <ScaleSelector
          selectedScale={selectedScale}
          selectedRoot={selectedRoot}
          onScaleSelect={handleScaleSelect}
        />
        <Fretboard 
          selectedNotes={fretboardNotes.selectedNotes} 
          scaleNotes={fretboardNotes.scaleNotes}
        />
      </div>
    </div>
  )
}

export default App
