import { useCurrentLesson, useStore } from '../store'

export function Header() {
  const isLoading = useStore((state) => state.isLoading)

  const { currentLesson, currentModel } = useCurrentLesson()

  if (isLoading) return <h1>Carregando...</h1>

  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-2xl font-bold">{currentLesson?.title}</h1>
      <span className="text-sm text-zinc-400">
        Módulo "{currentModel?.title}"
      </span>
    </div>
  )
}
