import { Button } from 'antd';
import { AnalysisResults } from '../AnalysisResults/AnalysisResults.tsx';
import { ImproveResults } from '../ImproveResults/ImproveResults.tsx';
import type {ResumeMode} from '../../services/resumeProcessor';

interface Props {
  mode: ResumeMode | null;
  data: any;
  isLoading: boolean;
}

export const ResultStep = ({ mode, data, isLoading }: Props) => (
  <div className="fade-in">
    {mode === 'rewrite' ? (
      <ImproveResults data={data} loading={isLoading} />
    ) : (
      <AnalysisResults data={data} loading={isLoading} />
    )}

    {!isLoading && (
      <div style={{ marginTop: '40px' }}>
        <Button
          block
          size="large"
          onClick={() => window.location.reload()}
          className="reset-button bento-card-static"
        >
          Начать новый сеанс
        </Button>
      </div>
    )}
  </div>
);
