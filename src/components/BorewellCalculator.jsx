import { useMemo, useState } from 'react';
import './BorewellCalculator.css';

// Borewell Cost Calculator — rate user ke diye asal average rate hain (2 Jan 2027).
// Website par sirf kul andaaz range dikhta hai; poora breakup WhatsApp message mein jata hai.
const WA_NUMBER = '919887524303';
const SOIL_FT = 260; // kachhi mitti average andaaz (asal 120–340 ft)

const METHODS = [
  ['dola', 'डोला + DTH'],
  ['rotary', 'रोटरी + DTH'],
  ['surface', 'सीधा DTH (सरफेस)'],
];
const CASINGS = [
  ['pvc', 'PVC'],
  ['cement', 'सीमेंट'],
  ['ms', 'MS पाइप'],
];
const PIPES = [
  ['column', 'कॉलम पाइप'],
  ['gi', 'GI पाइप'],
];
const SIZES = ['32', '40', '50'];
const HPS = ['3', '5', '7.5'];

const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

function calcBorewell(s) {
  const depth = Math.min(1500, Math.max(300, s.depth));
  const delivery = Math.min(depth, Math.max(100, s.delivery));
  const base = { dola: 140, rotary: 150, surface: 160 }[s.method];
  const drillLow = depth * base;
  const drillHigh = depth * (base + 40);
  const casing = s.casing === 'pvc'
    ? SOIL_FT * 130 + 1000 + 1500
    : s.casing === 'cement'
      ? SOIL_FT * 145 + 1500 + 1500
      : SOIL_FT * 400 + Math.ceil(SOIL_FT / 20) * 1000 + 2000;
  const cableM = Math.ceil((delivery + 20) * 0.3048);
  const cable = cableM * (s.hp === '7.5' ? 260 : 180);
  const pump = { 3: 35600, 5: 46500, '7.5': 56000 }[s.hp];
  const panel = { 3: 3500, 5: 5000, '7.5': 6500 }[s.hp];
  let pipeCost;
  let pipeLine;
  if (s.pipe === 'gi') {
    const n = Math.ceil(delivery / 20);
    const rate = { 32: 1800, 40: 1950, 50: 2150 }[s.size];
    pipeCost = n * rate + (4 * n + 4) * 10 + (n + 1) * 5 + 400 + 200 + 280 + 2500 + 1500;
    pipeLine = `GI पाइप ${s.size}mm, ${n} पीस समेत फिटिंग: ${fmt(pipeCost)}`;
  } else {
    const n = Math.ceil(delivery / 10);
    const rate = { 32: 410, 40: 480, 50: 650 }[s.size];
    pipeCost = n * rate + 1000 + cableM * 30 + 250 + 200 + 200 + 2500 + 1500;
    pipeLine = `कॉलम पाइप ${s.size}mm (15kg), ${n} पीस समेत फिटिंग: ${fmt(pipeCost)}`;
  }
  const fixed = casing + pipeCost + cable + pump + panel;
  return {
    depth, delivery, drillLow, drillHigh, casing, cable, cableM, pump, panel,
    pipeCost, pipeLine, low: drillLow + fixed, high: drillHigh + fixed,
  };
}

function Chips({ label, options, value, onChange }) {
  return (
    <div className="bw-field">
      <span className="bw-label">{label}</span>
      <div className="bw-chips" role="group" aria-label={label}>
        {options.map(([v, t]) => (
          <button
            key={v}
            type="button"
            className={`bw-chip${value === v ? ' on' : ''}`}
            aria-pressed={value === v}
            onClick={() => onChange(v)}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function BorewellCalculator() {
  const [gaon, setGaon] = useState('');
  const [depth, setDepth] = useState(700);
  const [delivery, setDelivery] = useState(600);
  const [method, setMethod] = useState('dola');
  const [casing, setCasing] = useState('pvc');
  const [pipe, setPipe] = useState('column');
  const [size, setSize] = useState('40');
  const [hp, setHp] = useState('5');

  const c = useMemo(
    () => calcBorewell({ depth, delivery, method, casing, pipe, size, hp }),
    [depth, delivery, method, casing, pipe, size, hp],
  );

  const onDepth = (v) => {
    setDepth(v);
    if (delivery > v) setDelivery(v);
  };
  const onMethod = (v) => {
    setMethod(v);
    if (v !== 'dola') setCasing('ms');
  };

  const methodName = METHODS.find(([v]) => v === method)[1];
  const casingName = CASINGS.find(([v]) => v === casing)[1];
  const message = [
    'नमस्ते, मुझे बोरवेल करवाना है।',
    `गाँव/एरिया: ${gaon.trim() || '—'}`,
    `कुल गहराई: ${c.depth} फीट`,
    `डिलीवरी लंबाई: ${c.delivery} फीट`,
    `तरीका: ${methodName}`,
    `केसिंग: ${casingName}`,
    `पंप: ${hp} HP`,
    '',
    'अंदाज़ breakup:',
    `ड्रिलिंग: ${fmt(c.drillLow)} – ${fmt(c.drillHigh)}`,
    `केसिंग (औसत ${SOIL_FT} फीट मिट्टी): ${fmt(c.casing)}`,
    c.pipeLine,
    `केबल ${c.cableM} मीटर: ${fmt(c.cable)}`,
    `पंप सेट: ${fmt(c.pump)}`,
    `पैनल: ${fmt(c.panel)}`,
    `कुल अंदाज़: ${fmt(c.low)} – ${fmt(c.high)}`,
    '',
    'कृपया पक्का रेट बताइए।',
  ].join('\n');
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <div className="bw-calc reveal">
      <div className="bw-head">
        <h3>बोरवेल खर्च कैलकुलेटर</h3>
        <p>गहराई और पंप चुनिए, अंदाज़ कुल खर्च तुरंत देखिए।</p>
      </div>
      <div className="bw-body">
        <div className="bw-field">
          <label className="bw-label" htmlFor="bwGaon">आपका गाँव / एरिया</label>
          <input
            id="bwGaon"
            type="text"
            value={gaon}
            onChange={(e) => setGaon(e.target.value)}
            placeholder="जैसे – कालवाड़"
            autoComplete="address-level2"
          />
        </div>
        <div className="bw-field">
          <div className="bw-row">
            <label className="bw-label" htmlFor="bwDepth">कुल गहराई</label>
            <span className="bw-val">{depth} फीट</span>
          </div>
          <input
            id="bwDepth"
            type="range"
            min="300"
            max="1500"
            step="10"
            value={depth}
            onChange={(e) => onDepth(Number(e.target.value))}
          />
        </div>
        <div className="bw-field">
          <div className="bw-row">
            <label className="bw-label" htmlFor="bwDelivery">डिलीवरी पाइप की लंबाई</label>
            <span className="bw-val">{delivery} फीट</span>
          </div>
          <input
            id="bwDelivery"
            type="range"
            min="100"
            max={depth}
            step="10"
            value={delivery}
            onChange={(e) => setDelivery(Number(e.target.value))}
          />
        </div>
        <Chips label="ड्रिलिंग का तरीका" options={METHODS} value={method} onChange={onMethod} />
        <Chips
          label="केसिंग पाइप (8 इंच, कच्ची मिट्टी तक)"
          options={method === 'dola' ? CASINGS : [['ms', 'MS पाइप']]}
          value={casing}
          onChange={setCasing}
        />
        <Chips label="डिलीवरी पाइप" options={PIPES} value={pipe} onChange={setPipe} />
        <Chips label="पाइप साइज़" options={SIZES.map((s) => [s, `${s}mm`])} value={size} onChange={setSize} />
        <Chips label="पंप" options={HPS.map((h) => [h, `${h} HP`])} value={hp} onChange={setHp} />
        <div className="bw-total" aria-live="polite">
          <span>अंदाज़ कुल खर्च</span>
          <strong>{fmt(c.low)} – {fmt(c.high)}</strong>
          <span>पूरी जानकारी WhatsApp पर मिलेगी</span>
        </div>
        <a className="bw-wa" href={waHref} target="_blank" rel="noopener noreferrer">
          WhatsApp पर पूरी जानकारी भेजें
        </a>
        <p className="bw-note">
          यह अंदाज़ है, पक्का रेट जगह देखने के बाद मिलेगा। केसिंग का खर्च औसत {SOIL_FT} फीट
          कच्ची मिट्टी पर गिना है; असल मिट्टी 120–340 फीट तक हो सकती है। साइट देखना मुफ़्त
          है, सर्वे ₹11,000 प्रति सर्वे, एडवांस नहीं। पानी की गारंटी नहीं है।
        </p>
      </div>
    </div>
  );
}
