import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { CheckCircle2, Download, QrCode } from 'lucide-react';
import { LIVE_WEBSITE_URL } from '../data/studioData';
import { playTapFeedback } from '../utils/feedback';

const WEBSITE_QR_URL = `${LIVE_WEBSITE_URL}/`;

function fillRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
}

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
        width: 720,
        margin: 3,
        errorCorrectionLevel: 'H',
        color: {
          dark: '#0b192c',
          light: '#ffffff',
        },
      });

      const canvas = document.createElement('canvas');
      canvas.width = 960;
      canvas.height = 1200;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Navy gradient poster background
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, '#0b192c');
      grad.addColorStop(1, '#152946');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Top & bottom gold accent stripes
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(0, 0, canvas.width, 16);
      ctx.fillRect(0, canvas.height - 12, canvas.width, 12);

      // Subtle gold inner border
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
      ctx.lineWidth = 3;
      ctx.strokeRect(28, 32, canvas.width - 56, canvas.height - 60);

      // Brand header text
      ctx.fillStyle = '#f3e5ab';
      ctx.font = '700 24px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('VELTRIX PRODUCTIVITY', canvas.width / 2, 92);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 40px Outfit, sans-serif';
      ctx.fillText('SCAN TO VISIT OUR WEBSITE', canvas.width / 2, 148);

      // White rounded QR container card
      const boxX = 120;
      const boxY = 195;
      const boxW = 720;
      const boxH = 720;
      ctx.fillStyle = '#ffffff';
      fillRoundedRect(ctx, boxX, boxY, boxW, boxH, 36);

      // Draw crisp QR image inside white container
      const img = new Image();
      img.src = qrHighRes;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('QR image load failed'));
      });
      ctx.drawImage(img, boxX + 36, boxY + 36, boxW - 72, boxH - 72);

      // Caption & full website URL footer
      ctx.fillStyle = '#f3e5ab';
      ctx.font = '700 24px Outfit, sans-serif';
      ctx.fillText(
        'Custom Websites, E-Commerce, Admin Panels & Apps',
        canvas.width / 2,
        988
      );

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '600 19px Outfit, sans-serif';
      ctx.fillText(WEBSITE_QR_URL, canvas.width / 2, 1040);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 19px Outfit, sans-serif';
      ctx.fillText(
        'Point any Phone Camera, Google Lens, or Scanner App',
        canvas.width / 2,
        1112
      );

      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = 'veltrix-website-qr-card.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3000);
    } catch {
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
            <p>Download the branded QR card PNG to share on WhatsApp or visiting cards</p>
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
            border: '1px solid rgba(212, 175, 55, 0.45)',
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
              fontSize: '11.5px',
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
            <span>Branded QR Card PNG downloaded!</span>
          </p>
        )}
      </div>
    </div>
  );
}
