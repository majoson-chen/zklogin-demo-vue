import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519'
import { useStorage } from '@vueuse/core'

export default function useEphemeralKeypair() {
    // as default
    const newKeypair = Ed25519Keypair.generate()

    const storage = useStorage('ephemeral-keypair-secret-key', newKeypair.getSecretKey())

    return Ed25519Keypair.fromSecretKey(storage.value)
}
