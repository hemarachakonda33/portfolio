import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// Example certificate images (replace with your own)
import cert1 from "../../assets/cert1.jpeg";
import cert2 from "../../assets/cert2.jpeg";
import cert3 from "../../assets/cert3.jpeg";

const certificateImages = [cert1, cert2, cert3];

const CertificateCarousel = () => {
  const [index, setIndex] = useState(0);

  // Auto-scroll every 3 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev === certificateImages.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
    id="certificates"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '32px 0',
        margin: '32px 0',
        background: 'transparent',
        width: '100%',
      }}
    >
      <h2
        style={{
          color: '#fff',
          fontSize: '2.8rem',
          fontWeight: 700,
          letterSpacing: 1,
          textAlign: 'center',
          marginBottom: 32,
          fontFamily: 'Segoe UI, sans-serif',
          width: '100%',
        }}
      >
        Certificates
      </h2>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 900,
            minWidth: 0,
            borderRadius: 24,
            overflow: 'hidden',
            boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
            background: '#fff',
            minHeight: 320,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 8px',
          }}
        >
          <div
            style={{
              width: '100%',
              height: 'auto',
              minHeight: 180,
              maxHeight: 520,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#fff',
              borderRadius: 18,
              padding: 8,
            }}
          >
            <a
              href={certificateImages[index]}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'block', width: '100%' }}
            >
              <img
                src={certificateImages[index]}
                alt={`Certificate ${index + 1}`}
                style={{
                  width: '100%',
                  maxWidth: 800,
                  height: 'auto',
                  maxHeight: 480,
                  borderRadius: 18,
                  objectFit: 'contain',
                  background: '#fff',
                  margin: 0,
                  padding: 0,
                  boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                  transition: 'box-shadow 0.2s',
                  display: 'block',
                }}
              />
            </a>
          </div>
        </div>
      </div>
      {/* Responsive styles for mobile/tablet */}
      <style>{`
        @media (max-width: 600px) {
          .certificate-carousel-container h2 {
            font-size: 2rem !important;
          }
          .certificate-carousel-img {
            max-width: 98vw !important;
            max-height: 220px !important;
          }
        }
        @media (max-width: 900px) {
          .certificate-carousel-img {
            max-width: 98vw !important;
            max-height: 320px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CertificateCarousel;
