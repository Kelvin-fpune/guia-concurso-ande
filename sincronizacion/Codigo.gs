/**
 * Sincronización del avance de la "Guía de estudio – Concurso ANDE".
 * Guarda el avance en un archivo de TU Google Drive (guia-ande-progreso.json).
 *
 * Cómo instalarlo (una sola vez):
 *  1. Entrá a https://script.google.com con tu cuenta de Gmail → "Nuevo proyecto".
 *  2. Borrá lo que aparece y pegá TODO este archivo. Guardá (ícono de disquete).
 *  3. "Implementar" → "Nueva implementación" → tipo "Aplicación web".
 *       Ejecutar como: Yo        ·   Quién tiene acceso: Cualquier usuario
 *  4. Tocá "Implementar", autorizá el acceso a Drive con tu cuenta
 *     (si aparece "Google no verificó esta app": Configuración avanzada → Ir al proyecto).
 *  5. Copiá la "URL de la aplicación web" (termina en /exec) y pegala en la guía:
 *     Mi progreso → Sincronización entre equipos.
 *
 * El CÓDIGO de abajo es la llave: sin él nadie puede leer ni cambiar tu avance,
 * aunque conozca la URL. No lo publiques.
 */
const CODIGO = 'CAMBIA-ESTE-CODIGO';   // ← poné acá un código propio y largo (letras y números), y no lo compartas
const ARCHIVO = 'guia-ande-progreso.json';

function archivo_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('archivoId');
  if (id) {
    try { return DriveApp.getFileById(id); } catch (e) { /* lo borraron: se crea de nuevo */ }
  }
  const f = DriveApp.createFile(ARCHIVO, JSON.stringify({ version: 0, datos: null }), 'application/json');
  props.setProperty('archivoId', f.getId());
  return f;
}

function leer_(f) {
  try { return JSON.parse(f.getBlob().getDataAsString() || '{}'); } catch (e) { return {}; }
}

function salida_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Leer el avance: GET ?codigo=... */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.codigo !== CODIGO) return salida_({ error: 'codigo' });
  const d = leer_(archivo_());
  return salida_({ ok: true, version: d.version || 0, datos: d.datos || null });
}

/** Guardar el avance: POST {codigo, base, datos}. Si otro equipo guardó antes, devuelve "conflicto". */
function doPost(e) {
  let p;
  try { p = JSON.parse(e.postData.contents); } catch (x) { return salida_({ error: 'formato' }); }
  if (!p || p.codigo !== CODIGO) return salida_({ error: 'codigo' });
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const f = archivo_();
    const d = leer_(f);
    const v = d.version || 0;
    if ((p.base || 0) < v) return salida_({ conflicto: true, version: v, datos: d.datos || null });
    f.setContent(JSON.stringify({ version: v + 1, guardado: new Date().toISOString(), datos: p.datos }));
    return salida_({ ok: true, version: v + 1 });
  } finally {
    lock.releaseLock();
  }
}
