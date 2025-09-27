import type { getZkLoginSignature } from '@mysten/sui/zklogin'
import { useStorage } from '@vueuse/core'

export type ZkLoginSignature = Parameters<typeof getZkLoginSignature>['0']['inputs']

const zkProof = useStorage<ZkLoginSignature | null>('zk-proof', null)
export function getZkProof() {
    if (!zkProof.value) {
        throw new Error('No zk-proof found')
    }
    return zkProof.value!
}

export function setZkProof(_zkProof: ZkLoginSignature) {
    zkProof.value = _zkProof
}
