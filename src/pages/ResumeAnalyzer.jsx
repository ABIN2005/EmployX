import { motion } from 'framer-motion'
import { FileScan, FileUp, Loader2, Sparkles, Wand2, X } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { GlassScoreRing } from '../components/shared/GlassScoreRing'
import { Button } from '../components/ui/Button'
import { Textarea } from '../components/ui/Input'
import { useToast } from '../hooks/useToast'
import { analyzeResume } from '../services/resumeAnalysisApi'
import { extractResumeText } from '../utils/extractResumeText'

function aiTone(score) {
  if (score < 35) return 'emerald'
  if (score < 60) return 'amber'
  return 'rose'
}

function aiLabel(score) {
  if (score < 35) return 'Low — reads specific & human'
  if (score < 60) return 'Moderate — some generic phrasing'
  return 'Elevated — consider more concrete detail'
}

export function ResumeAnalyzer() {
  const { showToast } = useToast()
  const inputRef = useRef(null)

  const [text, setText] = useState('')
  const [fileName, setFileName] = useState('')
  const [extracting, setExtracting] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [dragOver, setDragOver] = useState(false)

  const wordCount = text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0

  const processFile = useCallback(
    async (file) => {
      if (!file) return
      setExtracting(true)
      setResult(null)
      try {
        const extracted = await extractResumeText(file)
        setText(extracted)
        setFileName(file.name)
        showToast(`Loaded “${file.name}” (${extracted.split(/\s+/).filter(Boolean).length} words)`, 'success')
      } catch (e) {
        setText('')
        setFileName('')
        showToast(e.message || 'Could not read this file', 'error')
      } finally {
        setExtracting(false)
      }
    },
    [showToast]
  )

  const onInputChange = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (file) void processFile(file)
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    if (file) void processFile(file)
  }

  const clearFile = () => {
    setText('')
    setFileName('')
    setResult(null)
  }

  async function onAnalyze(e) {
    e.preventDefault()
    if (!text.trim()) {
      showToast('Upload a resume file first', 'info')
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const data = await analyzeResume(text)
      setResult(data)
      showToast('Analysis complete', 'success')
    } catch {
      showToast('Analysis failed — try again', 'error')
    } finally {
      setLoading(false)
    }
  }

  const busy = extracting || loading

  return (
    <div className="relative mx-auto max-w-5xl space-y-10 pb-12">
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-600/15" />
      <div className="pointer-events-none absolute -right-16 top-40 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-600/10" />

      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative text-center"
      >
        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-700 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-slate-900/50 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
          Resume intelligence
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          <span className="text-gradient">Resume analyzer</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Upload PDF, DOCX, or TXT from your device. We extract text in the browser, then score ATS readiness and
          AI-style phrasing (demo heuristics).
        </p>
      </motion.header>

      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        onSubmit={onAnalyze}
        className="relative"
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx,.txt,.text,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
          className="sr-only"
          aria-label="Upload resume file"
          onChange={onInputChange}
        />

        <div className="glass rounded-3xl border border-white/60 p-1 shadow-xl dark:border-white/5">
          <div className="rounded-[1.35rem] border border-white/40 bg-gradient-to-br from-white/90 via-white/70 to-indigo-50/40 p-5 dark:from-slate-900/90 dark:via-slate-900/70 dark:to-indigo-950/40">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
                <FileScan className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                Upload résumé
              </div>
              {fileName && (
                <button
                  type="button"
                  onClick={clearFile}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/60 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur-sm transition hover:bg-rose-50 hover:text-rose-700 dark:border-slate-600 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
                >
                  <X className="h-3.5 w-3.5" />
                  Remove file
                </button>
              )}
            </div>

            <div
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  inputRef.current?.click()
                }
              }}
              onDragEnter={(e) => {
                e.preventDefault()
                setDragOver(true)
              }}
              onDragLeave={(e) => {
                e.preventDefault()
                setDragOver(false)
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={onDrop}
              onClick={() => !busy && inputRef.current?.click()}
              className={`relative cursor-pointer rounded-2xl border-2 border-dashed px-6 py-14 text-center transition ${
                dragOver
                  ? 'border-indigo-500 bg-indigo-50/80 dark:border-indigo-400 dark:bg-indigo-950/40'
                  : 'border-white/60 bg-white/40 hover:border-indigo-300/80 hover:bg-white/60 dark:border-slate-600/60 dark:bg-slate-950/30 dark:hover:border-indigo-500/50'
              } ${busy ? 'pointer-events-none opacity-70' : ''}`}
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-violet-500/10" />
              <div className="relative mx-auto flex max-w-md flex-col items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/50 bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25 dark:border-white/10">
                  {extracting ? (
                    <Loader2 className="h-7 w-7 animate-spin" aria-hidden />
                  ) : (
                    <FileUp className="h-7 w-7" aria-hidden />
                  )}
                </div>
                <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {extracting ? 'Reading your file…' : 'Drop your file here or click to browse'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">PDF, DOCX, or TXT · max 8 MB</p>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="pointer-events-none mt-1"
                  tabIndex={-1}
                >
                  Choose file
                </Button>
              </div>
            </div>

            {text ? (
              <div className="mt-5">
                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-500">
                  Extracted text preview
                </p>
                <Textarea
                  readOnly
                  value={text}
                  className="min-h-[180px] cursor-default border-white/60 bg-white/40 font-mono text-sm dark:border-slate-600/60 dark:bg-slate-950/50"
                  aria-label="Extracted resume text"
                />
              </div>
            ) : (
              !extracting && (
                <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-500">
                  Optional: if upload fails for a scanned PDF, export text from Word or use a TXT export.
                </p>
              )
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/40 pt-4 dark:border-slate-700/50">
              <p className="text-xs text-slate-500 dark:text-slate-500">
                {fileName ? (
                  <>
                    <span className="font-medium text-slate-700 dark:text-slate-300">{fileName}</span>
                    {' · '}
                    {wordCount} words
                  </>
                ) : (
                  'No file loaded'
                )}
              </p>
              <Button type="submit" disabled={busy || !text.trim()} className="gap-2 shadow-lg shadow-indigo-500/20">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing…
                  </>
                ) : (
                  <>
                    <Wand2 className="h-4 w-4" />
                    Run analysis
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </motion.form>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative space-y-8"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass group rounded-3xl border border-white/50 p-8 shadow-2xl backdrop-blur-2xl dark:border-white/10">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/5 via-transparent to-violet-500/10 opacity-80" />
              <div className="relative flex flex-col items-center">
                <GlassScoreRing
                  value={result.atsScore}
                  label="ATS readiness"
                  sub="Structure, keywords & scan-friendly signals"
                  tone="indigo"
                  size={176}
                />
                <ul className="mt-6 w-full space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  <li className="flex justify-between rounded-lg bg-white/40 px-3 py-2 dark:bg-slate-800/50">
                    <span>Sections detected</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {result.sectionsFound.length ? result.sectionsFound.join(', ') : 'None obvious'}
                    </span>
                  </li>
                  <li className="flex justify-between rounded-lg bg-white/40 px-3 py-2 dark:bg-slate-800/50">
                    <span>Word count</span>
                    <span className="font-semibold tabular-nums text-slate-800 dark:text-slate-200">
                      {result.wordCount}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="glass group rounded-3xl border border-white/50 p-8 shadow-2xl backdrop-blur-2xl dark:border-white/10">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500/5 via-transparent to-fuchsia-500/10 opacity-80" />
              <div className="relative flex flex-col items-center">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">AI-style detector</p>
                <p className="mb-4 text-center text-xs text-slate-500 dark:text-slate-400">
                  Higher = more generic / templated phrasing (heuristic)
                </p>
                <GlassScoreRing
                  value={result.aiLikelihoodScore}
                  label="AI-style risk"
                  sub={aiLabel(result.aiLikelihoodScore)}
                  tone={aiTone(result.aiLikelihoodScore)}
                  size={176}
                />
                <div className="mt-6 w-full space-y-2">
                  {result.aiFactors.map((f, idx) => (
                    <div
                      key={`${idx}-${f}`}
                      className="rounded-xl border border-white/40 bg-white/35 px-3 py-2 text-xs text-slate-700 backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-300"
                    >
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl border border-white/50 p-6 shadow-xl backdrop-blur-2xl dark:border-white/10">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Suggestions</h2>
            <ul className="mt-4 space-y-3">
              {result.suggestions.map((s) => (
                <li
                  key={s}
                  className="flex gap-3 rounded-2xl border border-white/30 bg-white/30 px-4 py-3 text-sm text-slate-700 dark:border-slate-700/50 dark:bg-slate-900/30 dark:text-slate-300"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold text-white">
                    ✓
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-center text-[11px] text-slate-500 dark:text-slate-500">
            Demo analysis runs in your browser. Connect a backend model later for production-grade ATS & AI detection.
          </p>
        </motion.div>
      )}
    </div>
  )
}
