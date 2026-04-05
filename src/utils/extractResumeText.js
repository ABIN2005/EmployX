const MAX_BYTES = 8 * 1024 * 1024

const EXT = {
  pdf: ['.pdf'],
  docx: ['.docx'],
  txt: ['.txt', '.text'],
}

function extOf(name) {
  const i = name.lastIndexOf('.')
  return i >= 0 ? name.slice(i).toLowerCase() : ''
}

/**
 * @param {File} file
 * @returns {Promise<string>}
 */
async function extractPdf(file) {
  const [{ getDocument, GlobalWorkerOptions }, workerMod] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ])
  GlobalWorkerOptions.workerSrc = workerMod.default

  const data = await file.arrayBuffer()
  const pdf = await getDocument({ data }).promise
  const parts = []
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p)
    const content = await page.getTextContent()
    const line = content.items
      .map((item) => {
        if (item && typeof item === 'object' && 'str' in item && typeof item.str === 'string') {
          return item.str
        }
        return ''
      })
      .join(' ')
    parts.push(line)
  }
  return parts.join('\n').replace(/\s+/g, ' ').trim()
}

/**
 * @param {File} file
 * @returns {Promise<string>}
 */
async function extractDocx(file) {
  const mammoth = (await import('mammoth')).default
  const arrayBuffer = await file.arrayBuffer()
  const { value } = await mammoth.extractRawText({ arrayBuffer })
  return (value || '').trim()
}

/**
 * @param {File} file
 * @returns {Promise<string>}
 */
async function extractTxt(file) {
  return (await file.text()).trim()
}

/**
 * Extract plain text from a résumé file (PDF, DOCX, or TXT) in the browser.
 * @param {File} file
 * @returns {Promise<string>}
 */
export async function extractResumeText(file) {
  if (!file || !(file instanceof File)) {
    throw new Error('No file selected')
  }
  if (file.size > MAX_BYTES) {
    throw new Error('File is too large (max 8 MB)')
  }
  if (file.size === 0) {
    throw new Error('File is empty')
  }

  const ext = extOf(file.name)

  if (EXT.txt.includes(ext) || file.type === 'text/plain') {
    return extractTxt(file)
  }
  if (EXT.pdf.includes(ext) || file.type === 'application/pdf') {
    const text = await extractPdf(file)
    if (!text || text.length < 20) {
      throw new Error('Could not read text from this PDF (it may be scanned images only)')
    }
    return text
  }
  if (EXT.docx.includes(ext) || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    const text = await extractDocx(file)
    if (!text || text.length < 10) {
      throw new Error('Could not read meaningful text from this DOCX')
    }
    return text
  }
  if (ext === '.doc') {
    throw new Error('Legacy .doc is not supported — save as .docx or .pdf and try again')
  }

  throw new Error('Unsupported format. Use PDF, DOCX, or TXT')
}

export { MAX_BYTES }
