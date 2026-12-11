import type { ReactNode } from "react"

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text
    .split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, i) => {
      const key = `${keyPrefix}-${i}`
      if (part.startsWith("`") && part.endsWith("`")) return <code key={key}>{part.slice(1, -1)}</code>
      if (part.startsWith("**") && part.endsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>
      return part
    })
}

export function renderMarkdown(source: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const segments = source.trim().split(/```(\w+)?\n([\s\S]*?)```/g)

  for (let i = 0; i < segments.length; i += 3) {
    const prose = segments[i] ?? ""
    const lang = segments[i + 1]
    const code = segments[i + 2]

    prose
      .split(/\n\s*\n/)
      .map((block) => block.trim())
      .filter(Boolean)
      .forEach((block, j) => {
        const key = `b-${i}-${j}`
        const lines = block.split("\n").map((l) => l.trim())

        if (block.startsWith("### ")) nodes.push(<h3 key={key}>{block.slice(4)}</h3>)
        else if (block.startsWith("## ")) nodes.push(<h2 key={key}>{block.slice(3)}</h2>)
        else if (block.startsWith("> "))
          nodes.push(<blockquote key={key}>{renderInline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "), key)}</blockquote>)
        else if (lines.every((l) => l.startsWith("- ")))
          nodes.push(
            <ul key={key}>
              {lines.map((l, k) => (
                <li key={k}>{renderInline(l.slice(2), `${key}-${k}`)}</li>
              ))}
            </ul>,
          )
        else if (lines.every((l) => /^\d+\.\s/.test(l)))
          nodes.push(
            <ol key={key}>
              {lines.map((l, k) => (
                <li key={k}>{renderInline(l.replace(/^\d+\.\s/, ""), `${key}-${k}`)}</li>
              ))}
            </ol>,
          )
        else nodes.push(<p key={key}>{renderInline(lines.join(" "), key)}</p>)
      })

    if (code !== undefined) {
      nodes.push(
        <pre key={`code-${i}`} data-lang={lang || "code"}>
          <code>{code.trimEnd()}</code>
        </pre>,
      )
    }
  }

  return nodes
}
