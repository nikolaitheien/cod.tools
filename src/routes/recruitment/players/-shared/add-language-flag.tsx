import * as React from 'react'

export type Language =
  | 'English'
  | 'Spanish'
  | 'Mandarin'
  | 'Hindi'
  | 'Arabic'
  | 'Bengali'
  | 'Portuguese'
  | 'Russian'
  | 'Japanese'
  | 'Filipino'
  | 'German'
  | 'French'
  | 'Korean'
  | 'Turkish'
  | 'Vietnamese'
  | 'Italian'
  | 'Persian'
  | 'Polish'
  | 'Indonesian'
  | 'Thai'
  | 'Urdu'

const LANGUAGE_FLAG: Record<Language, string> = {
  English: '🇬🇧',
  Spanish: '🇪🇸',
  Mandarin: '🇨🇳',
  Hindi: '🇮🇳',
  Arabic: '🇸🇦',
  Bengali: '🇧🇩',
  Portuguese: '🇧🇷',
  Russian: '🇷🇺',
  Japanese: '🇯🇵',
  Filipino: '🇵🇭',
  German: '🇩🇪',
  French: '🇫🇷',
  Korean: '🇰🇷',
  Turkish: '🇹🇷',
  Vietnamese: '🇻🇳',
  Italian: '🇮🇹',
  Persian: '🇮🇷',
  Polish: '🇵🇱',
  Indonesian: '🇮🇩',
  Thai: '🇹🇭',
  Urdu: '🇵🇰',
}

/**
 * Returns a React node with flags prefixed to language names.
 * - Accepts a single language, an array of languages, or undefined.
 * - Falls back to '—' when input is empty or undefined.
 * - Uses accessible emoji with aria-labels.
 */
export function addLanguageFlag(
  languages: Language | Language[] | undefined
): React.ReactNode {
  if (!languages || (Array.isArray(languages) && languages.length === 0)) {
    return '—'
  }

  const list = Array.isArray(languages) ? languages : [languages]

  // Build a comma-separated React fragment like: "🇬🇧 English, 🇪🇸 Spanish"
  return (
    <>
      {list.map((lang, idx) => {
        const flag = LANGUAGE_FLAG[lang as Language]
        return (
          <React.Fragment key={`${lang}-${idx}`}>
            <span className='inline-flex items-center'>
              <span role='img' aria-label={`flag for ${lang}`} className='mr-1'>
                {flag}
              </span>
              {lang}
            </span>
            {idx < list.length - 1 ? ', ' : null}
          </React.Fragment>
        )
      })}
    </>
  )
}
