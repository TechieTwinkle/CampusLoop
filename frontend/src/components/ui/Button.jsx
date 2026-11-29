const variants = {
  lime: 'bg-lime text-ink hover:shadow-[4px_4px_0_var(--color-violet)]',
  violet: 'bg-violet-deep text-white hover:shadow-[4px_4px_0_var(--color-lime)]',
  ghost: 'border-2 border-paper/70 text-paper hover:bg-paper hover:text-ink',
  quiet: 'bg-paper/10 text-paper hover:bg-paper/20',
}
const sizes = { sm: 'px-3.5 py-1.5 text-xs', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-base' }

export default function Button({
  to,
  variant = 'lime',
  size = 'md',
  loading = false,
  className = '',
  children,
  ...rest
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-sm font-bold transition duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-none ${variants[variant]} ${sizes[size]} ${className}`
  if (to) {
    return (
      <a href={`#${to}`} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button className={cls} disabled={loading || rest.disabled} {...rest}>
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
      )}
      {children}
    </button>
  )
}
