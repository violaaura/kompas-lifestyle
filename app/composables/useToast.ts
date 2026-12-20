interface ToastMessage {
  id: number
  text: string
  tone: 'success' | 'info'
}

export function useToast() {
  const toasts = useState<ToastMessage[]>('kl-toasts', () => [])
  function show(text: string, tone: ToastMessage['tone'] = 'success') {
    const id = Date.now() + Math.random()
    toasts.value.push({ id, text, tone })
    setTimeout(() => {
      toasts.value = toasts.value.filter(t => t.id !== id)
    }, 3600)
  }
  function dismiss(id: number) {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }
  return { toasts, show, dismiss }
}
