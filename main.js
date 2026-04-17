/* ─────────────────────────────────────────
   Colombia Turística — Dashboard con Plotly
   ───────────────────────────────────────── */

const GOLD        = '#C9A84C';
const GOLD_LIGHT  = '#E8C97A';
const GOLD_PALE   = '#F5EDD6';
const INK         = '#1A1208';
const INK_LIGHT   = '#7A6840';
const CREAM       = '#FAF6EE';
const WHITE       = '#FFFFFF';

const COLOR_PALETTE = [
  '#C9A84C','#3B7A8C','#B85C38','#5B8A5B','#7B5EA7',
  '#C45C7A','#4A7DAA','#8B6914','#2E7D6E','#A04545'
];

const config = { responsive: true, displayModeBar: false };

const baseFont = { family: "'DM Sans', sans-serif", color: INK_LIGHT, size: 12 };

const baseLayout = {
  paper_bgcolor: 'rgba(0,0,0,0)',
  plot_bgcolor:  'rgba(0,0,0,0)',
  font: baseFont,
  margin: { t: 10, r: 16, b: 40, l: 16 },
  xaxis: { gridcolor: '#EDE5D0', zerolinecolor: '#D5C9A8', tickfont: baseFont },
  yaxis: { gridcolor: '#EDE5D0', zerolinecolor: '#D5C9A8', tickfont: baseFont },
};

/* ── DATA ──────────────────────────────── */

const deptData = {
  'Quindío':        5,
  'Antioquia':      5,
  'Cundinamarca':   3,
  'Bolívar':        3,
  'Magdalena':      3,
  'Boyacá':         3,
  'Huila':          3,
  'Santander':      2,
  'Cauca':          2,
  'Nariño':         2,
  'Valle del Cauca':2,
  'Bogotá D.C.':    2,
  'Caldas':         1,
  'Meta':           1,
  'La Guajira':     1,
  'Atlántico':      1,
  'Guaviare':       1,
  'San Andrés':     1,
};

const citiesData = {
  'Quindío/Armenia': 3,
  'Santa Marta':     3,
  'Medellín':        3,
  'Cartagena':       2,
  'Bogotá':          2,
  'Salento':         2,
  'Popayán':         2,
  'Boyacá/Tunja':    2,
  'Neiva/Huila':     2,
  'Nariño/Ipiales':  2,
};

const typesData = {
  'Parques naturales':   10,
  'Patrimonio histórico': 9,
  'Playas y costas':      6,
  'Volcanes y nevados':   5,
  'Museos y cultura':     5,
  'Parques temáticos':    3,
  'Arqueología':          3,
};

/* ── SORT helpers ────────────────────────── */
function sortedKeys(obj, asc = false) {
  return Object.keys(obj).sort((a,b) => asc
    ? obj[a] - obj[b]
    : obj[b] - obj[a]
  );
}

/* ── 1. DEPARTAMENTOS (barras horizontales) ─ */
(function chartDept() {
  const labels = sortedKeys(deptData, true);
  const values = labels.map(k => deptData[k]);
  const colors = values.map(v =>
    v >= 5 ? '#C9A84C' : v >= 3 ? '#E8C97A' : '#D5C9A8'
  );

  const trace = {
    type: 'bar',
    orientation: 'h',
    x: values,
    y: labels,
    text: values.map(String),
    textposition: 'outside',
    textfont: { color: INK_LIGHT, size: 12 },
    marker: {
      color: colors,
      line: { color: WHITE, width: 1.5 }
    },
    hovertemplate: '<b>%{y}</b><br>Atracciones: %{x}<extra></extra>',
  };

  const layout = {
    ...baseLayout,
    height: 480,
    margin: { t: 10, r: 60, b: 30, l: 130 },
    xaxis: { ...baseLayout.xaxis, title: '', tickfont: baseFont, dtick: 1 },
    yaxis: { ...baseLayout.yaxis, tickfont: { ...baseFont, size: 12 }, automargin: true },
    bargap: 0.28,
  };

  Plotly.newPlot('chart-dept', [trace], layout, config);
})();

/* ── 2. CIUDADES (barras verticales) ─────── */
(function chartCities() {
  const labels = sortedKeys(citiesData);
  const values = labels.map(k => citiesData[k]);

  const trace = {
    type: 'bar',
    x: labels,
    y: values,
    text: values.map(String),
    textposition: 'outside',
    textfont: { color: INK_LIGHT, size: 13, weight: 500 },
    marker: {
      color: COLOR_PALETTE.slice(0, labels.length),
      line: { color: WHITE, width: 1.5 }
    },
    hovertemplate: '<b>%{x}</b><br>Atracciones: %{y}<extra></extra>',
  };

  const layout = {
    ...baseLayout,
    height: 340,
    margin: { t: 20, r: 16, b: 80, l: 36 },
    xaxis: {
      ...baseLayout.xaxis,
      tickfont: { ...baseFont, size: 11 },
      tickangle: -35,
      automargin: true
    },
    yaxis: { ...baseLayout.yaxis, dtick: 1 },
    bargap: 0.3,
  };

  Plotly.newPlot('chart-cities', [trace], layout, config);
})();

/* ── 3. TIPOS (dona) ─────────────────────── */
(function chartTypes() {
  const labels = Object.keys(typesData);
  const values = Object.values(typesData);
  const total  = values.reduce((a,b) => a+b, 0);

  const trace = {
    type: 'pie',
    hole: 0.52,
    labels,
    values,
    textinfo: 'percent',
    textposition: 'inside',
    textfont: { family: "'DM Sans', sans-serif", size: 12, color: '#FFFFFF' },
    insidetextorientation: 'auto',
    marker: {
      colors: COLOR_PALETTE.slice(0, labels.length),
      line: { color: '#FFFFFF', width: 2 }
    },
    hovertemplate: '<b>%{label}</b><br>%{value} atracciones (%{percent})<extra></extra>',
    pull: values.map((_,i) => i === 0 ? 0.04 : 0),
  };

  const layout = {
    ...baseLayout,
    height: 300,
    margin: { t: 10, r: 10, b: 10, l: 10 },
    showlegend: true,
    legend: {
      orientation: 'h',
      x: 0.5,
      xanchor: 'center',
      y: -0.08,
      font: { family: "'DM Sans', sans-serif", size: 11, color: '#7A6840' },
      bgcolor: 'rgba(0,0,0,0)',
      itemwidth: 30,
    },
    annotations: [{
      text: '<b>' + total + '</b><br><span style="font-size:11px">total</span>',
      x: 0.5, y: 0.5,
      xref: 'paper', yref: 'paper',
      showarrow: false,
      font: { family: "'Playfair Display', serif", size: 22, color: '#1A1208' }
    }]
  };

  Plotly.newPlot('chart-types', [trace], layout, config);
})();


