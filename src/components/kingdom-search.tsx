import { Input } from '@/components/ui/input'
import { SearchIcon } from 'lucide-react'

export type KingdomSearchProps = {
  id?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  label?: string
  className?: string
}

export function KingdomSearch({
  id,
  value,
  onChange,
  placeholder,
  className,
}: KingdomSearchProps) {
  return (
    <div className={className}>
      <div className='relative'>
        <SearchIcon className='absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? 'e.g. 176 or EIS'}
          className='pl-8'
        />
      </div>
    </div>
  )
}
export default KingdomSearch
