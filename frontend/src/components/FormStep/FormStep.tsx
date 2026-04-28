import { Button } from 'antd';
import { RewriteField } from '../RewriteField/RewriteField.tsx';
import { ResumeUploadForm } from '../ResumeUploadForm/ResumeUploadForm.tsx';
import type {ResumeMode} from '../../services/resumeProcessor';

interface Props {
  mode: ResumeMode;
  extraSkills: string;
  setExtraSkills: (val: string) => void;
  onBack: () => void;
  onExecute: (payload: any) => void;
  isLoading: boolean;
}

export const FormStep = ({ mode, extraSkills, setExtraSkills, onBack, onExecute, isLoading }: Props) => (
  <div className="fade-in">
    <Button type="link" onClick={onBack} className="back-button">
      ← Вернуться к выбору
    </Button>
    <div className="bento-card-static">
      {mode === 'rewrite' && (
        <RewriteField value={extraSkills} onChange={setExtraSkills} />
      )}
      <ResumeUploadForm onFinish={onExecute} loading={isLoading} />
    </div>
  </div>
);
