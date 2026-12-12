import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { CheckCircle2, Copy, Download, QrCode } from 'lucide-react';
import { LIVE_WEBSITE_URL } from '../data/studioData';
import { playTapFeedback } from '../utils/feedback';

interface QrPreset {
  id: string;
  label: string;
  url: string;
  caption: string;
}

const QR_PRESETS: QrPreset[] = [
  {
    id: 'home',
    label: 'Full Website',
    url: `${LIVE_WEBSITE_URL}/`,
    caption: 'Official Website • Services, Pricing & Apps',
  },
  {
    id: 'apps',
    label: 'Last Projects (#apps)',
    url: `${LIVE_WEBSITE_URL}/#apps`,
    caption: 'Published Google Play Apps • Pockiva & Needly',
  },
  {
    id: 'pricing',
    label: 'Pricing (#pricing)',
    url: `${LIVE_WEBSITE_URL}/#pricing`,
    caption: 'Website & E-Commerce Development Packages',
  },
  {
    id: 'contact',
    label: 'Quote Form (#contact)',
    url: `${LIVE_WEBSITE_URL}/#contact`,
    caption: 'Direct Project Inquiry & Quote Builder',
  },
];

export function StudioQrShareCard() {
  const [targetUrl, setTargetUrl] = useState<string>(QR_PRESETS[1].url);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);
  const [statusNote, setStatusNote] = useState<string>('');

  const trimmedUrl = targetUrl.trim() || `${LIVE_WEBSITE_URL}/`;
  const activePreset = QR_PRESETS.find((p) => p.url === trimmedUrl);

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(trimmedUrl, {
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
  }, [trimmedUrl]);

  function handleSelectPreset(preset: QrPreset) {
    playTapFeedback(640, 0.04, 12);
    setTargetUrl(preset.url);
    setStatusNote('');
  }

  async function handleCopyLink() {
    playTapFeedback(660, 0.04, 12);
    try {
      await navigator.clipboard.writeText(trimmedUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      setStatusNote('Copy manually from the link box above.');
    }
  }

  async function handleDownloadPosterPng() {
    playTapFeedback(700, 0.045, 14);
    try {
      const qrHighRes = await QRCode.toDataURL(trimmedUrl, {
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
      canvas.height = 1180;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Outer navy card background
      ctx.fillStyle = '#0b192c';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Gold accent bar
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(0, 0, canvas.width, 16);

      // Brand header text
      ctx.fillStyle = '#f3e5ab';
      ctx.font = '700 24px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('VELTRIX PRODUCTIVITY', canvas.width / 2, 84);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 40px Outfit, sans-serif';
      ctx.fillText('SCAN TO VISIT OUR WEBSITE', canvas.width / 2, 138);

      // White QR container box
      const boxX = 120;
      const boxY = 185;
      const boxW = 720;
      const boxH = 720;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 36);
      ctx.fill();

      // Draw QR image inside white container
      const img = new Image();
      img.src = qrHighRes;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('QR image load failed'));
      });
      ctx.drawImage(img, boxX + 36, boxY + 36, boxW - 72, boxH - 72);

      // Caption & URL footer
      ctx.fillStyle = '#f3e5ab';
      ctx.font = '700 24px Outfit, sans-serif';
      ctx.fillText(
        activePreset?.caption || 'Custom Web, E-Commerce & Privacy-First Apps',
        canvas.width / 2,
        980
      );

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '500 22px Outfit, sans-serif';
      const displayUrl =
        trimmedUrl.length > 56 ? `${trimmedUrl.slice(0, 53)}...` : trimmedUrl;
      ctx.fillText(displayUrl, canvas.width / 2, 1030);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 20px Outfit, sans-serif';
      ctx.fillText(
        'Point any Phone Camera, Google Lens, or Scanner App',
        canvas.width / 2,
        1100
      );

      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = `veltrix-qr-${activePreset?.id || 'website'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setStatusNote('Branded QR Card PNG downloaded! Ready to share or print.');
    } catch {
      setStatusNote('Could not generate PNG download on this browser.');
    }
  }

  async function handleDownloadRawSvg() {
    playTapFeedback(660, 0.04, 12);
    try {
      const svgString = await QRCode.toString(trimmedUrl, {
        type: 'svg',
        margin: 3,
        errorCorrectionLevel: 'H',
        color: {
          dark: '#0b192c',
          light: '#ffffff',
        },
      });
      const blob = new Blob([svgString], { type: 'image/svg+xml' });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `veltrix-qr-${activePreset?.id || 'website'}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
      setStatusNote('Print-ready vector QR (SVG) downloaded.');
    } catch {
      setStatusNote('Could not generate SVG download on this browser.');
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
          <div>
            <span className="app-badge badge-navy">
              Instant Scan &amp; Share
            </span>
            <h3>Website QR Code Generator</h3>
            <p>
              Scan with any phone camera or download PNG/SVG for visiting cards &amp;
              WhatsApp
            </p>
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px',
          alignItems: 'center',
        }}
      >
        {/* Left: Branded QR Code Preview */}
        <div
          style={{
            background: 'linear-gradient(155deg, var(--navy) 0%, var(--navy-light) 100%)',
            borderRadius: '22px',
            padding: '22px',
            textAlign: 'center',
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
            Veltrix Productivity • Official QR
          </span>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              padding: '14px',
              maxWidth: '240px',
              margin: '0 auto 14px',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.18)',
            }}
          >
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code for ${trimmedUrl}`}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  borderRadius: '8px',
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
              fontSize: '13px',
              fontWeight: 700,
              color: '#f3e5ab',
              marginBottom: '4px',
            }}
          >
            {activePreset?.caption || 'Scan to Open Link'}
          </p>
          <p
            style={{
              fontSize: '11.5px',
              color: '#cbd5e1',
              wordBreak: 'break-all',
            }}
          >
            {trimmedUrl}
          </p>
        </div>

        {/* Right: Presets, Custom URL & Downloads */}
        <div>
          <span
            style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: 700,
              color: 'var(--navy)',
              marginBottom: '8px',
            }}
          >
            Quick Section QR Links
          </span>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '16px',
            }}
          >
            {QR_PRESETS.map((preset) => {
              const isActive = trimmedUrl === preset.url;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  style={{
                    padding: '8px 13px',
                    borderRadius: '11px',
                    border: isActive
                      ? '1px solid var(--navy)'
                      : '1px solid var(--border)',
                    background: isActive ? 'var(--navy)' : '#f8fafc',
                    color: isActive ? '#f3e5ab' : 'var(--navy)',
                    fontSize: '13px',
                    fontWeight: 700,
                    fontFamily: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="qr-target-url"
              style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 700,
                color: 'var(--navy)',
                marginBottom: '6px',
              }}
            >
              Website URL for QR Code (Edit anytime for custom domain)
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <input
                id="qr-target-url"
                type="url"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://veltrixproductivityofficialcom-zeta.vercel.app/#apps"
                style={{
                  flex: '1 1 220px',
                  padding: '11px 14px',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  background: '#f8fafc',
                  fontFamily: 'inherit',
                  fontSize: '14px',
                }}
              />
              <button
                type="button"
                className="btn-outline"
                onClick={handleCopyLink}
                style={{ padding: '10px 14px', fontSize: '13.5px' }}
              >
                <Copy className="h-4 w-4" />
                {copiedUrl ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={handleDownloadPosterPng}
            >
              <Download className="h-4 w-4" />
              Download QR Card (PNG)
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={handleDownloadRawSvg}
            >
              <Download className="h-4 w-4" />
              Download Print QR (SVG)
            </button>
          </div>

          {statusNote && (
            <p
              role="status"
              style={{
                marginTop: '12px',
                color: '#15803d',
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                padding: '9px 13px',
                borderRadius: '11px',
                fontSize: '13px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{statusNote}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
