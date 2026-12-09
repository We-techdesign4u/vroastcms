import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
  appearance?: 'white' | 'gold'
}

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className, appearance } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  if (appearance == 'white') {
    return (
      <img
        alt="Vroast Logo"
        width={193}
        height={34}
        loading={loading}
        fetchPriority={priority}
        decoding="async"
        className={clsx('flex object-top object-contain', className)}
        src="/assets/icons/AF_Logo_2.png"
      />
    )
  }

  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="Vroast Logo"
      width={193}
      height={34}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('flex object-top object-contain', className)}
      src="/assets/icons/AF_Logo_gold.png"
    />
  )
}
