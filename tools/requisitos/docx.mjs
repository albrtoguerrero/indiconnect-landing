// Escritor mínimo de documentos Word (.docx), sin dependencias.
// La salida es determinista: el mismo contenido produce siempre los mismos bytes,
// lo que permite comprobar que una versión ya emitida no ha cambiado.

const TABLA_CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) { c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; }
  return c >>> 0;
});

function crc32(datos) {
  let c = 0xffffffff;
  for (const b of datos) { c = TABLA_CRC[(c ^ b) & 0xff] ^ (c >>> 8); }
  return (c ^ 0xffffffff) >>> 0;
}

// ZIP sin compresión y con fecha fija (1 de enero de 1980).
function zip(ficheros) {
  const partes = [];
  const indice = [];
  let posicion = 0;
  for (const [nombre, texto] of ficheros) {
    const ruta = Buffer.from(nombre, 'utf8');
    const datos = Buffer.from(texto, 'utf8');
    const crc = crc32(datos);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x21, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(datos.length, 18);
    local.writeUInt32LE(datos.length, 22);
    local.writeUInt16LE(ruta.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x21, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(datos.length, 20);
    central.writeUInt32LE(datos.length, 24);
    central.writeUInt16LE(ruta.length, 28);
    central.writeUInt32LE(posicion, 42);
    partes.push(local, ruta, datos);
    indice.push(central, ruta);
    posicion += 30 + ruta.length + datos.length;
  }
  const tamano = indice.reduce((s, b) => s + b.length, 0);
  const fin = Buffer.alloc(22);
  fin.writeUInt32LE(0x06054b50, 0);
  fin.writeUInt16LE(ficheros.length, 8);
  fin.writeUInt16LE(ficheros.length, 10);
  fin.writeUInt32LE(tamano, 12);
  fin.writeUInt32LE(posicion, 16);
  return Buffer.concat([...partes, ...indice, fin]);
}

const escapar = (t) => String(t)
  .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const tramo = ({ texto, negrita, color }) => {
  const formato = (negrita ? '<w:b/>' : '') + (color ? `<w:color w:val="${color}"/>` : '');
  return `<w:r>${formato ? `<w:rPr>${formato}</w:rPr>` : ''}<w:t xml:space="preserve">${escapar(texto)}</w:t></w:r>`;
};

// Párrafo: texto simple o lista de tramos. «destacado» marca lo nuevo o cambiado.
export function parrafo(contenido, { estilo, vineta, destacado } = {}) {
  const tramos = typeof contenido === 'string' ? [{ texto: contenido }] : contenido;
  let formato = estilo ? `<w:pStyle w:val="${estilo}"/>` : '';
  if (vineta) { formato += '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>'; }
  if (destacado) {
    formato += '<w:pBdr><w:left w:val="single" w:sz="24" w:space="8" w:color="0B6E80"/></w:pBdr>'
      + '<w:shd w:val="clear" w:color="auto" w:fill="E8F3F5"/>';
  }
  return `<w:p>${formato ? `<w:pPr>${formato}</w:pPr>` : ''}${tramos.map(tramo).join('')}</w:p>`;
}

export function tabla(anchos, filas) {
  const borde = (lado) => `<w:${lado} w:val="single" w:sz="4" w:space="0" w:color="BBBBBB"/>`;
  const celda = (texto, i, cabecera) => `<w:tc><w:tcPr><w:tcW w:w="${anchos[i]}" w:type="dxa"/></w:tcPr>${
    parrafo([{ texto, negrita: cabecera }], { estilo: 'Celda' })}</w:tc>`;
  return `<w:tbl><w:tblPr><w:tblW w:w="${anchos.reduce((a, b) => a + b, 0)}" w:type="dxa"/><w:tblBorders>${
    ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(borde).join('')
  }</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${
    anchos.map((a) => `<w:gridCol w:w="${a}"/>`).join('')}</w:tblGrid>${
    filas.map((f, n) => `<w:tr>${f.map((t, i) => celda(t, i, n === 0)).join('')}</w:tr>`).join('')}</w:tbl>`;
}

const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const TIPO = 'application/vnd.openxmlformats-officedocument.wordprocessingml';

function estilo(id, nombre, tamano, { negrita, color, antes = 0, despues = 120, seguir } = {}) {
  return `<w:style w:type="paragraph" w:styleId="${id}"${id === 'Normal' ? ' w:default="1"' : ''}><w:name w:val="${nombre}"/>${
    id === 'Normal' ? '' : '<w:basedOn w:val="Normal"/><w:next w:val="Normal"/>'
  }<w:pPr>${seguir ? '<w:keepNext/>' : ''}<w:spacing w:before="${antes}" w:after="${despues}"/></w:pPr><w:rPr>${
    negrita ? '<w:b/>' : ''}${color ? `<w:color w:val="${color}"/>` : ''}<w:sz w:val="${tamano}"/></w:rPr></w:style>`;
}

const ESTILOS = `${XML}<w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial" w:eastAsia="Arial"/><w:sz w:val="21"/><w:lang w:val="es-ES"/></w:rPr></w:rPrDefault></w:docDefaults>${[
  estilo('Normal', 'Normal', 21),
  estilo('Title', 'Title', 32, { negrita: true, despues: 80, seguir: true }),
  estilo('Subtitulo', 'Subtitle', 19, { color: '666666', despues: 240 }),
  estilo('Heading1', 'heading 1', 26, { negrita: true, antes: 320, despues: 140, seguir: true }),
  estilo('Heading2', 'heading 2', 22, { negrita: true, antes: 200, despues: 100, seguir: true }),
  estilo('Celda', 'Table Cell', 18, { despues: 0 }),
].join('')}</w:styles>`;

const VINETAS = `${XML}<w:numbering ${W}><w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>`;

// «bloques» es la lista de párrafos y tablas ya generados.
export function docx(bloques) {
  const cuerpo = `${XML}<w:document ${W}><w:body>${bloques.join('')}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const parte = (ruta, tipo) => `<Override PartName="/word/${ruta}.xml" ContentType="${TIPO}.${tipo}+xml"/>`;
  return zip([
    ['[Content_Types].xml', `${XML}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${
      parte('document', 'document.main')}${parte('styles', 'styles')}${parte('numbering', 'numbering')}</Types>`],
    ['_rels/.rels', `${XML}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="word/document.xml"/></Relationships>`],
    ['word/_rels/document.xml.rels', `${XML}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="${REL}/numbering" Target="numbering.xml"/></Relationships>`],
    ['word/document.xml', cuerpo],
    ['word/styles.xml', ESTILOS],
    ['word/numbering.xml', VINETAS],
  ]);
}
