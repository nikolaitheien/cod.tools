import ReactMarkdown, { type Components } from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize'
import remarkGfm from 'remark-gfm'

const NAMED = new Set([
  'red',
  'green',
  'blue',
  'orange',
  'purple',
  'teal',
  'gray',
])
const HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/

function preprocessColorTags(md: string) {
  return md.replace(
    /\[color=(#[0-9a-fA-F]{3,6}|[a-zA-Z]+)\]([\s\S]*?)\[\/color\]/g,
    (_m, c, inner) => {
      const color =
        typeof c === 'string' && (HEX.test(c) || NAMED.has(c.toLowerCase()))
          ? c
          : 'inherit'
      return `<span style="color:${color}">${inner}</span>`
    }
  )
}

const components: Components = {
  a: ({ node, ...props }) => (
    <a {...props} target='_blank' rel='noopener noreferrer' />
  ),
}

const schema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    span: [
      ...(defaultSchema.attributes?.span ?? []),
      ['style', /^color:\s*(#[0-9a-fA-F]{3,6}|[a-zA-Z]+)\s*;?$/],
    ],
  },
}

export function RichDescription({ markdown }: { markdown: string }) {
  const source = preprocessColorTags(markdown || '')
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw, [rehypeSanitize, schema]]}
      components={components}
    >
      {source}
    </ReactMarkdown>
  )
}
