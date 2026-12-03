import { useState } from 'react';
import { Link } from 'react-router-dom';

const TONES = {
  fair: { label: 'Fair', swatch: '#F6D5C3', colors: [['Pastel pink', '#F8C8DC'], ['Light blue', '#A9CCE3'], ['Lavender', '#D7BDE2'], ['Mint', '#A8E6CF']] },
  medium: { label: 'Medium', swatch: '#D9A678', colors: [['Olive green', '#7B8F4A'], ['Warm red', '#C0392B'], ['Mustard', '#D4A017'], ['Teal', '#2A8C82']] },
  dark: { label: 'Deep', swatch: '#8A5A3C', colors: [['Bright yellow', '#F7C948'], ['Royal blue', '#2E4BC6'], ['Magenta', '#B0126B'], ['Emerald', '#0E9F6E']] },
};

export default function SkinAnalysis() {
  const [tone, setTone] = useState('');
  const result = TONES[tone];

  return (
    <div className="section narrow center-text">
      <h1 className="page-title">Colour match</h1>
      <p>Pick the tone closest to yours and we'll suggest shades that tend to look great.</p>

      <div className="tones">
        {Object.entries(TONES).map(([key, t]) => (
          <button key={key} className={`tone ${tone === key ? 'on' : ''}`} onClick={() => setTone(key)} aria-pressed={tone === key}>
            <span className="tone-dot" style={{ background: t.swatch }} />
            {t.label}
          </button>
        ))}
      </div>

      {result && (
        <div className="panel">
          <h2>Shades for {result.label.toLowerCase()} skin</h2>
          <div className="swatches">
            {result.colors.map(([name, hex]) => (
              <div key={name} className="swatch">
                <span style={{ background: hex }} />
                {name}
              </div>
            ))}
          </div>
          <Link to="/shop" className="btn">Shop these colours</Link>
        </div>
      )}
    </div>
  );
}
