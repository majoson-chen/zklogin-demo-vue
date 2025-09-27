import { useStorage } from '@vueuse/core'

export function useLoginParams() {
    return useStorage('login-params', {
        maxEpoch: 0,
        randomness: '',
    })
}
