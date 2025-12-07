import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, QrCode } from 'lucide-react';

const QRCodeGenerator = () => {
    const [text, setText] = useState('');
    const qrRef = useRef();

    const handleDownload = () => {
        const canvas = qrRef.current.querySelector('canvas');
        if (!canvas) return;

        const url = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = url;
        link.download = 'qrcode.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '24px',
            padding: '3rem',
            width: '100%',
            maxWidth: '450px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{
                    display: 'inline-flex',
                    padding: '12px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '16px',
                    marginBottom: '1rem',
                    color: '#a78bfa'
                }}>
                    <QrCode size={32} />
                </div>
                <h1 style={{ fontSize: '2rem', fontWeight: '600', marginBottom: '0.5rem' }}>QR Generator</h1>
                <p style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Enter text to generate your QR code</p>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter URL or text..."
                    style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(0, 0, 0, 0.2)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        color: 'white',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'all 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#8b5cf6'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
                />
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                background: 'white',
                padding: '20px',
                borderRadius: '16px',
                marginBottom: '2rem',
                minHeight: '240px'
            }} ref={qrRef}>
                {text ? (
                    <QRCodeCanvas
                        value={text}
                        size={200}
                        level={"H"}
                        includeMargin={true}
                    />
                ) : (
                    <div style={{ color: '#94a3b8', textAlign: 'center' }}>
                        <QrCode size={48} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
                        <p style={{ fontSize: '0.9rem' }}>QR code will appear here</p>
                    </div>
                )}
            </div>

            <button
                onClick={handleDownload}
                disabled={!text}
                style={{
                    width: '100%',
                    padding: '1rem',
                    background: text ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(255,255,255,0.05)',
                    color: text ? 'white' : 'rgba(255,255,255,0.3)',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s ease',
                    cursor: text ? 'pointer' : 'not-allowed',
                    boxShadow: text ? '0 10px 15px -3px rgba(102, 126, 234, 0.4)' : 'none'
                }}
            >
                <Download size={20} />
                Download QR Code
            </button>
        </div>
    );
};

export default QRCodeGenerator;
