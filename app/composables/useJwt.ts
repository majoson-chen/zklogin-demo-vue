import { decodeJwt } from '@mysten/sui/zklogin'
import { useStorage } from '@vueuse/core'

const localJwt = useStorage<string>('google-jwt', '')
const decodedLocalJwt = computed(() => {
    return decodeJwt(localJwt.value)
})

export function setLocalJwt(jwt: string) {
    localJwt.value = jwt
}

export function useLocalJwt() {
    if (!localJwt.value) {
        throw new Error('No jwt found')
    }
    return localJwt
}

export function useDecodedLocalJwt() {
    if (!localJwt.value) {
        throw new Error('No decoded jwt found')
    }
    return decodedLocalJwt
}
