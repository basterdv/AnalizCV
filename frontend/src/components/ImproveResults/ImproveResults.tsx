import {Card, Typography, Button, Space, message, Skeleton, Divider} from 'antd';
import {CopyOutlined, CheckSquareOutlined, RocketOutlined} from '@ant-design/icons';
import type {ImprovedResume} from '../../types/analysis';

const {Title, Paragraph, Text} = Typography;

interface ImproveResultsProps {
    data: ImprovedResume | null;
    loading?: boolean;
}

export const ImproveResults = ({data, loading}: ImproveResultsProps) => {
    const cardStyle = {
        borderRadius: 24,
        border: '1px solid #303030',
        background: '#141414',
        width: '100%'
    };

    if (loading) {
        return (
            <Card title="ИИ переписывает резюме..." style={cardStyle}>
                <Skeleton active paragraph={{rows: 10}}/>
            </Card>
        );
    }

    if (!data) return null;

    const handleCopy = () => {
        if (data.improved_resume) {
            navigator.clipboard.writeText(data.improved_resume);
            message.success('Текст скопирован в буфер обмена');
        }
    };

    return (
        <Card
            className="bento-card-static"
            title={<span style={{color: '#fff'}}>Результат улучшения</span>}
            extra={
                <Button icon={<CopyOutlined/>} onClick={handleCopy} type="primary" ghost>
                    Копировать
                </Button>
            }
            style={cardStyle}
        >
            {/* 1. Улучшенный текст */}
            <Title level={5} style={{color: '#aaa'}}>Обновленное резюме</Title>
            <div style={{
                background: '#0a0a0a',
                padding: '24px',
                borderRadius: '16px',
                border: '1px solid #262626',
                marginBottom: '24px'
            }}>
                <Paragraph style={{color: '#d9d9d9', whiteSpace: 'pre-wrap', fontSize: '15px', lineHeight: '1.6'}}>
                    {data.improved_resume}
                </Paragraph>
            </div>

            {/* 2. Что было изменено */}
            <Title level={5} style={{color: '#aaa'}}>Внесенные изменения</Title>
            <div style={{marginBottom: '24px'}}>
                <Space orientation="vertical" style={{width: '100%'}}>
                    {(data.changes_made ?? []).map((change, idx) => (
                        <div key={idx} style={{display: 'flex', gap: '8px', alignItems: 'flex-start'}}>
                            <CheckSquareOutlined style={{color: '#722ed1', marginTop: '4px'}}/>
                            <Text style={{color: '#d9d9d9'}}>{change}</Text>
                        </div>
                    ))}
                </Space>
            </div>

            <Divider style={{borderColor: '#303030'}}/>

            {/* 3. Совет по карьере */}
            <div style={{
                background: 'rgba(114, 46, 209, 0.05)',
                padding: '16px',
                borderRadius: '12px',
                border: '1px solid rgba(114, 46, 209, 0.2)'
            }}>
                <Space>
                    <RocketOutlined style={{color: '#722ed1'}}/>
                    <Title level={5} style={{color: '#fff', margin: 0}}>Совет по карьере</Title>
                </Space>
                <Paragraph
                    style={{
                        color: '#aaa',
                        marginTop: '8px',
                        marginBottom: 0,
                        fontStyle: 'italic' // ИСПРАВЛЕНО: используем fontStyle вместо italic
                    }}
                >
                    {data.career_advice}
                </Paragraph>
            </div>
        </Card>
    );
};
