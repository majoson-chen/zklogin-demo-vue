import { generateRandomness } from '@mysten/sui/zklogin'
import { useStorage } from '@vueuse/core'

export function useUserSalt() {
    return useStorage('user-salt', generateRandomness())
}
