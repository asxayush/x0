import { Check, Copy, X } from 'lucide-react';
import { Children, isValidElement, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

function CodeBlock({ children }) {
  const [copyState, setCopyState] = useState("idle")
  const codeElement = Children.toArray(children).find(isValidElement)
  const code = Children.toArray(codeElement?.props.children)
    .map((child) => typeof child === "string" ? child : "")
    .join("")
  const className = codeElement?.props.className ?? ""
  const language = className.match(/language-([\w+#.-]+)/)?.[1] ?? "text"

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopyState("copied")
    } catch (error) {
      console.error("Failed to copy code block:", error)
      setCopyState("failed")
    }
  }

  return (
    <div className="my-4 max-w-full overflow-hidden rounded-xl border border-white/10 bg-[#111318]">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
          {language}
        </span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          aria-label={copyState === "copied" ? "Code copied" : "Copy code"}
        >
          {copyState === "copied" ? <Check size={14} /> : <Copy size={14} />}
          {copyState === "copied" ? "Copied" : copyState === "failed" ? "Copy failed" : "Copy"}
        </button>
      </div>
      <pre className="max-w-full overflow-x-auto p-4 text-sm leading-6 text-slate-100">
        {children}
      </pre>
    </div>
  )
}

function MessageBubble({ role, content, images }) {
  const isUser = role === "user"
  const [lightBox, setLightBox] = useState(null)

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`w-fit max-w-[92vw] md:max-w-[72%]
        px-4 py-2.5 rounded-2xl
        break-words overflow-hidden
        leading-relaxed
        ${isUser
            ? "bg-gradient-to-br from-indigo-500 to-violet-700 text-white rounded-tr-sm"
            : "bg-white/[0.03] text-slate-200 rounded-tl-sm"
          }`}
      >
        <div className="markdown-content">
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h1 className="mb-4 mt-6 text-3xl font-bold leading-tight text-white first:mt-0">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="mb-3 mt-6 text-2xl font-semibold leading-tight text-white">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="mb-2 mt-5 text-xl font-semibold leading-snug text-slate-100">
                  {children}
                </h3>
              ),
              h4: ({ children }) => (
                <h4 className="mb-2 mt-4 text-lg font-semibold text-slate-100">
                  {children}
                </h4>
              ),
              h5: ({ children }) => (
                <h5 className="mb-2 mt-4 text-base font-semibold text-slate-100">
                  {children}
                </h5>
              ),
              h6: ({ children }) => (
                <h6 className="mb-2 mt-4 text-sm font-semibold uppercase tracking-wide text-slate-300">
                  {children}
                </h6>
              ),
              a: ({ children, href, ...props }) => (
                <a
                  {...props}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-indigo-300 underline decoration-indigo-400/50 underline-offset-2 transition-colors hover:text-indigo-200"
                >
                  {children}
                </a>
              ),
              pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
            }}
          >
            {content}
          </Markdown>
        </div>

        {images?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                onClick={() => setLightBox(image)}
                loading="lazy"
                alt={`Image ${index + 1}`}
                className="h-24 w-24 cursor-pointer rounded-md object-cover"
              />
            ))}
          </div>
        )}
      </div>

      {lightBox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
          <button
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white/80 hover:text-white"
            onClick={() => setLightBox(null)}
            aria-label="Close image preview"
          >
            <X />
          </button>
          <img
            src={lightBox}
            alt="Image preview"
            className="max-h-[85vh] max-w-[90vw] rounded-2xl border border-white/10 object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  )
}

export default MessageBubble
