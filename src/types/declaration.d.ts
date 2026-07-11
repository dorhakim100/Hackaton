declare module '*.scss' {
  const content: Record<string, string>
  export default content
}

declare module '*.json' {
  const value: Record<string, unknown>
  export default value
}
