import { useState, useMemo } from 'react';
import { Space, App as AntApp, ConfigProvider, theme } from 'antd';
import { Footer } from '../../components/Footer/Footer';
import { ModeSelection } from '../../components/ModeSelection/ModeSelection';
import { ResumeHeader } from '../../components/ResumeHeader/ResumeHeader';
import { FormStep } from '../../components/FormStep/FormStep';
import { ResultStep } from '../../components/ResultStep/ResultStep';
import { useResumeAction } from '../../hooks/useResumeAction';
import { resumeApi } from '../../api/resumeApi';
import { ResumeProcessor } from '../../services/resumeProcessor';
import type { ResumeMode } from '../../services/resumeProcessor';
import type { ResumePayload } from '../../types/analysis';

export const ResumePage = () => {
  const { notification } = AntApp.useApp();
  const [mode, setMode] = useState<ResumeMode | null>(null);
  const [extraSkills, setExtraSkills] = useState('');

  const { data, isLoading, execute } = useResumeAction<any, ResumePayload>(
    async (payload) => {
      try {
        if (mode === 'rewrite') return await resumeApi.fetchImprove(payload, extraSkills);
        return await resumeApi.fetchAnaliz(ResumeProcessor.preparePayload(payload, mode!, extraSkills));
      } catch (err: any) {
        notification.error({ title: 'Ошибка ИИ', description: err.message || 'Ошибка запроса' });
        throw err;
      }
    }
  );

  const currentStep = useMemo(() => {
    if (data || isLoading) return 'results';
    if (mode) return 'form';
    return 'selection';
  }, [data, mode, isLoading]);

  return (
    <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
      <div className="page-container">
        <div className="glow-effect" />
        <div className="main-content-wrapper">
          <Space orientation="vertical" size={48} style={{ width: '100%', position: 'relative', zIndex: 1 }}>

            <ResumeHeader />

            <main style={{ maxWidth: 800, margin: '0 auto', width: '100%' }}>
              {currentStep === 'selection' && <ModeSelection onSelect={setMode} />}

              {currentStep === 'form' && (
                <FormStep
                  mode={mode!}
                  extraSkills={extraSkills}
                  setExtraSkills={setExtraSkills}
                  onBack={() => setMode(null)}
                  onExecute={execute}
                  isLoading={isLoading}
                />
              )}

              {currentStep === 'results' && (
                <ResultStep mode={mode} data={data} isLoading={isLoading} />
              )}
            </main>
          </Space>
        </div>
        <div className="footer-container">
          <Footer />
        </div>
      </div>
    </ConfigProvider>
  );
};
