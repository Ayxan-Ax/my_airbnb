import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'outline'

const styles: Record<Variant, string> = {
  primary: 'bg-rose-500 text-white hover:bg-rose-600',
  outline: 'border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
}

export default function Button({ variant = 'primary', className = '', ...props }: Props) {
  return (
    <button
      {...props}
      className={`rounded-lg px-4 py-2 transition disabled:opacity-40 ${styles[variant]} ${className}`}
    />
  )
}