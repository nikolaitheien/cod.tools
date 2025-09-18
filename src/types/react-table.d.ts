import '@tanstack/table-core'

declare module '@tanstack/table-core' {
  interface ColumnMeta<TData, TValue> {
    filter?: {
      label: string
      variant:
        | { kind: 'oneOf'; options?: string[] }
        | { kind: 'arraySome'; options?: string[] }
        | { kind: 'numberRange'; min?: number; max?: number }
    }
    align?: 'left' | 'right' | 'center'
  }
}
