import React from 'react'

interface LegalDocRendererProps {
  content: string | string[]
}

function renderInlineFormatted(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/g)
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index} className="font-bold">{part.slice(2, -2)}</strong>
    }
    return part
  })
}

export default function LegalDocRenderer({ content }: LegalDocRendererProps) {
  const rawText = Array.isArray(content) ? content.join('\n\n') : content
  const lines = rawText.split(/\r?\n/)

  const elements: React.ReactNode[] = []
  let currentList: string[] = []
  let currentTableRows: string[][] = []
  let paragraphBuffer: string[] = []

  const flushList = (keyPrefix: string) => {
    if (currentList.length > 0) {
      const items = [...currentList]
      currentList = []
      elements.push(
        <ul key={`${keyPrefix}-ul`} className="list-disc pl-6 mb-5 space-y-2">
          {items.map((item, i) => (
            <li key={i} className="text-[#0C2233] text-[17px] leading-[1.65] font-sans">
              {renderInlineFormatted(item)}
            </li>
          ))}
        </ul>
      )
    }
  }

  const flushTable = (keyPrefix: string) => {
    if (currentTableRows.length > 0) {
      const rows = [...currentTableRows]
      currentTableRows = []
      const header = rows[0]
      const body = rows.slice(1)

      elements.push(
        <div key={`${keyPrefix}-table`} className="overflow-x-auto my-6 border border-slate-200 rounded-xl bg-white shadow-sm">
          <table className="w-full text-left border-collapse min-w-[500px]">
            {header && (
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {header.map((cell, idx) => (
                    <th key={idx} className="p-3.5 font-heading font-bold text-[#0C2233] text-[15px] sm:text-[17px] border-r border-slate-200 last:border-r-0">
                      {renderInlineFormatted(cell.trim())}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {body.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/50 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="p-3.5 text-[#0C2233] text-[15px] sm:text-[17px] leading-[1.65] font-sans border-r border-slate-100 last:border-r-0">
                      {renderInlineFormatted(cell.trim())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
  }

  const flushParagraph = (keyPrefix: string) => {
    if (paragraphBuffer.length > 0) {
      const pText = paragraphBuffer.join(' ').trim()
      paragraphBuffer = []
      if (pText) {
        elements.push(
          <p key={`${keyPrefix}-p`} className="mb-4 text-[#0C2233] text-[17px] leading-[1.65] font-sans">
            {renderInlineFormatted(pText)}
          </p>
        )
      }
    }
  }

  let lineIdx = 0
  while (lineIdx < lines.length) {
    const rawLine = lines[lineIdx]
    const line = rawLine.trim()

    if (!line) {
      flushParagraph(`line-${lineIdx}`)
      flushList(`line-${lineIdx}`)
      flushTable(`line-${lineIdx}`)
      lineIdx++
      continue
    }

    if (line.startsWith('|')) {
      flushParagraph(`line-${lineIdx}`)
      flushList(`line-${lineIdx}`)
      const cells = line.split('|').slice(1, -1)
      if (!cells.every(c => /^:?-+:?$/.test(c.trim()))) {
        currentTableRows.push(cells)
      }
      lineIdx++
      continue
    } else {
      flushTable(`line-${lineIdx}`)
    }

    if (line.startsWith('- ')) {
      flushParagraph(`line-${lineIdx}`)
      currentList.push(line.slice(2).trim())
      lineIdx++
      continue
    } else {
      flushList(`line-${lineIdx}`)
    }

    if (line.startsWith('### ')) {
      flushParagraph(`line-${lineIdx}`)
      elements.push(
        <h3 key={`h3-${lineIdx}`} className="font-heading font-bold text-xl sm:text-2xl text-[#0C2233] mt-8 mb-3 tracking-tight">
          {renderInlineFormatted(line.slice(4).trim())}
        </h3>
      )
      lineIdx++
      continue
    }

    if (line.startsWith('## ')) {
      flushParagraph(`line-${lineIdx}`)
      elements.push(
        <h2 key={`h2-${lineIdx}`} className="font-heading font-bold text-2xl sm:text-3xl text-[#0C2233] mt-10 mb-4 tracking-tight">
          {renderInlineFormatted(line.slice(3).trim())}
        </h2>
      )
      lineIdx++
      continue
    }

    if (line.startsWith('# ')) {
      flushParagraph(`line-${lineIdx}`)
      elements.push(
        <h1 key={`h1-${lineIdx}`} className="font-heading font-bold text-3xl sm:text-4xl text-[#0C2233] mt-2 mb-6 tracking-tight">
          {renderInlineFormatted(line.slice(2).trim())}
        </h1>
      )
      lineIdx++
      continue
    }

    paragraphBuffer.push(line)
    lineIdx++
  }

  flushParagraph(`final-p`)
  flushList(`final-list`)
  flushTable(`final-table`)

  return <div className="space-y-1">{elements}</div>
}
