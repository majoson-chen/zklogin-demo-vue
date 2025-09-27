import type { Ref } from 'vue'

export function usePromiseAutoLoading<T extends Promise<any>>(fn: () => T): {
    loading: Ref<boolean>
    task: T
} {
    const loading = ref(false)

    function runTask() {
        loading.value = true
        const task = fn()
        task.finally(() => {
            loading.value = false
        })
        return task
    }

    return {
        loading,
        task: runTask(),
    }
}
