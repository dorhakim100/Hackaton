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

    const fallback = <FallbackCmp size={fallbackSize} />

    let content
    if (isLoading) {
      content = fallback
    } else if (isSuspense) {
      content = (
        <Suspense fallback={fallback}>
          <Component {...(rest as P)} />
        </Suspense>
      )
    } else {
      content = <Component {...(rest as P)} />
    }

    // Stable shell so theme transitions (and loading swaps) stay aligned
    return <div className='with-suspense-container'>{content}</div>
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
