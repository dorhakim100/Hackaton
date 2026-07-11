import { Suspense, type ComponentType, type LazyExoticComponent } from 'react'

import { Spinner, type SpinnerSize } from '../CustomMui/Spinner/Spinner'

export type FallbackSize = SpinnerSize

export type SuspenseControlProps = {
  isSuspense?: boolean
  fallback?: ComponentType<{ size?: FallbackSize }>
  fallbackSize?: FallbackSize
  isLoading?: boolean
}

export type WithSuspenseProps<P> = P & SuspenseControlProps

export function withSuspense<P extends object>(
  Component: ComponentType<P> | LazyExoticComponent<ComponentType<P>>,
) {
  function SuspenseWrapped(props: WithSuspenseProps<P>) {
    const {
      isSuspense = true,
      fallback: FallbackCmp = Spinner,
      fallbackSize = 'm',
      isLoading = false,
      ...rest
    } = props

    if (isLoading) return <FallbackCmp size={fallbackSize} />

    const content = <Component {...(rest as P)} />

    if (!isSuspense) return content

    return (
      <Suspense fallback={<FallbackCmp size={fallbackSize} />}>
        {content}
      </Suspense>
    )
  }

  const innerName =
    'displayName' in Component && Component.displayName
      ? Component.displayName
      : 'name' in Component && Component.name
        ? Component.name
        : 'Component'

  SuspenseWrapped.displayName = `withSuspense(${innerName})`

  return SuspenseWrapped
}
