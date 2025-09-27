import type { getZkLoginSignature } from '@mysten/sui/zklogin'
import { useStorage } from '@vueuse/core'

export type PartialZkLoginSignature = Omit<
    Parameters<typeof getZkLoginSignature>['0']['inputs'],
    'addressSeed'
>

const zkProof = useStorage<PartialZkLoginSignature | null>('zk-proof', null)
export function getZkProof() {
    if (!zkProof.value) {
        throw new Error('No zk-proof found')
    }
    return zkProof.value!
}

export function setZkProof(_zkProof: PartialZkLoginSignature) {
    zkProof.value = _zkProof
}
