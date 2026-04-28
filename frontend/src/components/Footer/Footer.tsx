import { Typography, Divider } from 'antd';
import { SendOutlined } from '@ant-design/icons';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={footerStyle}>
      <Divider style={{ borderColor: 'rgba(255,255,255,0.05)', margin: '40px 0 24px' }} />

      <div style={contentStyle}>
        <Typography.Text style={{ color: '#434343', fontSize: '12px', letterSpacing: '1px' }}>
          © {currentYear} RESUME INTELLIGENCE
        </Typography.Text>

        <div style={{ display: 'flex', gap: '24px' }}>
          <a
            href="https://t.me"
            target="_blank"
            rel="noreferrer"
            className="footer-link"
            style={linkStyle}
          >
            <SendOutlined /> <span style={{ marginLeft: 4 }}>LanshakovVG</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

// Стили для футера
const footerStyle: React.CSSProperties = {
  width: '100%',
  maxWidth: 800,
  margin: '0 auto',
  paddingBottom: '40px',
  textAlign: 'center',
};

const contentStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '12px',
};

const linkStyle: React.CSSProperties = {
  color: '#8c8c8c',
  fontSize: '14px',
  transition: 'color 0.3s ease',
  display: 'flex',
  alignItems: 'center',
};
