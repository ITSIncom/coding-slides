import { defineMermaidSetup } from '@slidev/types'

// Diagrammi in tinta con il resto del deck (leggibili sia in chiaro sia in scuro).
export default defineMermaidSetup(() => ({
  theme: 'base',
  themeVariables: {
    fontFamily: 'Inter, sans-serif',
    primaryColor: '#ccfbf1',
    primaryBorderColor: '#0f766e',
    primaryTextColor: '#0f172a',
    lineColor: '#64748b',
    edgeLabelBackground: '#f1f5f9',
    tertiaryColor: '#f1f5f9',
  },
}))
