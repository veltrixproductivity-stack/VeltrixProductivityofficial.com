import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { CheckCircle2, Download, QrCode } from 'lucide-react';
import { LIVE_WEBSITE_URL } from '../data/studioData';
import { playTapFeedback } from '../utils/feedback';

const WEBSITE_QR_URL = `${LIVE_WEBSITE_URL}/`;

export function StudioQrShareCard() {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [downloaded, setDownloaded] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(WEBSITE_QR_URL, {
      width: 640,
      margin: 3,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#0b192c',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrDataUrl('');
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleDownloadQrPng() {
    playTapFeedback(700, 0.045, 14);
    try {
      const qrHighRes = await QRCode.toDataURL(WEBSITE_QR_URL, {
        width: 800,
        margin: 3,
        errorCorrectionLevel: 'H',
        color: {
          dark: '#0b192c',
          light: '#ffffff',
        },
      });

      const link = document.createElement('a');
      link.href = qrHighRes;
      link.download = 'veltrix-website-qr.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3000);
    } catch {
      // Fallback: download preview data URL if already generated
      if (!qrDataUrl) return;
      const link = document.createElement('a');
      link.href = qrDataUrl;
      link.download = 'veltrix-website-qr.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  return (
    <div
      className="app-showcase"
      id="qr-share"
      style={{ marginTop: '24px', marginBottom: 0 }}
    >
      <div className="app-top">
        <div className="app-identity">
          <div className="studio-emblem-icon" aria-hidden="true">
            <QrCode className="h-9 w-9" />
          </div>
          <div style={{ minWidth: 0 }}>
            <span className="app-badge badge-navy">Official Website QR</span>
            <h3>Scan &amp; Visit Veltrix Productivity</h3>
            <p>Download the PNG QR code to share on WhatsApp or visiting cards</p>
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '16px',
        }}
      >
        <div
          style={{
            background:
              'linear-gradient(155deg, var(--navy) 0%, var(--navy-light) 100%)',
            borderRadius: '22px',
            padding: '20px',
            width: '100%',
            maxWidth: '300px',
            color: '#ffffff',
            border: '1px solid rgba(212, 175, 55, 0.4)',
            boxShadow: '0 14px 32px rgba(11, 25, 44, 0.16)',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '1.2px',
              color: '#f3e5ab',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            Veltrix Productivity
          </span>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '12px',
              width: '100%',
              maxWidth: '220px',
              margin: '0 auto 12px',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.18)',
            }}
          >
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="QR code for Veltrix Productivity website"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  borderRadius: '6px',
                }}
              />
            ) : (
              <div style={{ padding: '40px 10px', color: 'var(--muted)' }}>
                Generating QR...
              </div>
            )}
          </div>

          <p
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#cbd5e1',
              wordBreak: 'break-all',
            }}
          >
            {WEBSITE_QR_URL}
          </p>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={handleDownloadQrPng}
        >
          <Download className="h-4 w-4" />
          Download QR Code (PNG)
        </button>

        {downloaded && (
          <p
            role="status"
            style={{
              color: '#15803d',
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
              padding: '8px 14px',
              borderRadius: '11px',
              fontSize: '13px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>QR Code PNG downloaded!</span>
          </p>
        )}
      </div>
    </div>
  );
}
