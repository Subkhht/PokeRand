// Detecta si el navegador puede usar aceleración por hardware real.
// Si no hay WebGL o el renderizador es software (SwiftShader, llvmpipe...),
// el juego entra en modo de renderizado ligero y evita WebGL/Pixi.
export function hasHardwareAcceleration(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    if (!gl) return false
    const ext = (gl as WebGLRenderingContext).getExtension('WEBGL_debug_renderer_info')
    if (!ext) return true
    const renderer = String((gl as WebGLRenderingContext).getParameter(ext.UNMASKED_RENDERER_WEBGL) ?? '')
    return !/swiftshader|software|llvmpipe|basic render|microsoft basic/i.test(renderer)
  } catch {
    return false
  }
}
