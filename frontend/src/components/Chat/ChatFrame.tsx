import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

import { type Message } from "../../../../shared/types";

interface ChatFrameProps {
  isUser: boolean;
  log: Message;
}
export default function ChatFrame({ isUser, log }: ChatFrameProps) {
  return (
    <>
      {isUser ? (
        <div style={{ whiteSpace: "pre-wrap" }}>{log.content}</div>
      ) : (
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkBreaks]}
          components={{
            code({ node, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || "");
              const isCodeBlock = !!match;

              return isCodeBlock ? (
                <SyntaxHighlighter
                  style={vscDarkPlus}
                  language={match[1]}
                  PreTag="div"
                  {...(props as any)}
                >
                  {String(children).replace(/\n$/, "")}
                </SyntaxHighlighter>
              ) : (
                <code
                  className={className}
                  style={{
                    backgroundColor: "#e0e0e0",
                    padding: "2px 4px",
                    borderRadius: "4px",
                    fontFamily: "monospace",
                  }}
                  {...props}
                >
                  {children}
                </code>
              );
            },
          }}
        >
          {log.content.trim()}
        </ReactMarkdown>
      )}
    </>
  );
}
