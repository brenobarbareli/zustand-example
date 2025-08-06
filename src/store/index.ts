import { create } from 'zustand'
import { api } from '../lib/axios'

interface Course {
  id: number
  modules: Array<{
    id: number
    title: string
    lessons: Array<{
      id: string
      title: string
      duration: string
    }>
  }>
}

export interface PlayerState {
  currentModuleIndex: number
  currentLessonIndex: number
  course: Course | null
  isLoading: boolean
  play: (moduleAndLessonIndex: [number, number]) => void
  next: VoidFunction
  load: () => Promise<void>
}

export const useStore = create<PlayerState>((set, get) => {
  return {
    course: null,
    currentLessonIndex: 0,
    currentModuleIndex: 0,
    isLoading: true,

    play: (moduleAndLessonIndex: [number, number]) => {
      const [moduleIndex, lessonIndex] = moduleAndLessonIndex

      set({
        currentModuleIndex: moduleIndex,
        currentLessonIndex: lessonIndex,
      })
    },
    next: () => {
      const { currentLessonIndex, currentModuleIndex, course } = get()
      const nextLessonIndex = currentLessonIndex + 1

      const nextLesson =
        course?.modules[currentModuleIndex].lessons[nextLessonIndex]

      if (nextLesson) {
        set({ currentLessonIndex: nextLessonIndex })
      } else {
        const nextModelIndex = currentModuleIndex + 1

        const nextModule = course?.modules[nextModelIndex]

        if (nextModule) {
          set({
            currentModuleIndex: nextModelIndex,
            currentLessonIndex: 0,
          })
        }
      }
    },

    load: async () => {
      set({
        isLoading: true,
      })
      const response = await api.get('/courses/1')

      set({
        course: response.data,
        isLoading: false,
      })
    },
  }
})

export const useCurrentLesson = () => {
  const { currentLessonIndex, currentModuleIndex, course } = useStore()
  const currentModel = course?.modules[currentModuleIndex]
  const currentLesson = currentModel?.lessons[currentLessonIndex]

  return { currentModel, currentLesson }
}
