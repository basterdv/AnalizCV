// src/pages/ResumePage/components/StepRenderer.tsx
// Отвечает только за отображение нужного шага (Open/Closed Principle)
import {ModeSelection} from "../ModeSelection/ModeSelection.tsx";

export const StepRenderer = ({
  view, 
  onSelectMode, 
  formContent, 
  resultsContent 
}: never) => {
  if (view === 'results') return resultsContent;
  if (view === 'form') return formContent;
  return <ModeSelection onSelect={onSelectMode} />;
};
