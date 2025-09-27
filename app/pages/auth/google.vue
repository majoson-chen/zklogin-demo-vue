<script lang="ts" setup>
import { decodeJwt, genAddressSeed, getExtendedEphemeralPublicKey, jwtToAddress } from '@mysten/sui/zklogin'

const router = useRouter()
const route = useRoute()
const { maxEpoch, randomness } = toRefs(useLoginParams().value)
const userSalt = useUserSalt()
const ephemeralKeyPair = useEphemeralKeypair()

const jwt = computed(() => {
    const hash = route.hash

    // slice(1): remove the first #
    const params = new URLSearchParams(hash.slice(1))
    return params.get('id_token')
})

const decodedJwt = computed(() => {
    return decodeJwt(jwt.value!)
})

const address = computed(() => {
    return jwtToAddress(jwt.value!, userSalt.value)
})

async function getProof() {
    const extendedEphemeralPublicKey = getExtendedEphemeralPublicKey(
        ephemeralKeyPair.getPublicKey(),
    )
    const addressSeed = genAddressSeed(
        userSalt.value,
        'sub',
        decodedJwt.value.sub,
        decodedJwt.value.aud,
    ).toString()
    try {
        const partialZkProof = await $fetch<string>('https://prover-dev.mystenlabs.com/v1', {
            method: 'POST',
            body: {
                jwt: jwt.value!,
                extendedEphemeralPublicKey,
                maxEpoch: maxEpoch.value,
                jwtRandomness: randomness.value,
                salt: userSalt.value,
                keyClaimName: 'sub',
            },
        }) as any
        console.log('partialZkProof: ', partialZkProof)
        setZkProof({
            ...partialZkProof,
            addressSeed,
        })
    }
    catch (error) {
        throw new Error('Failed to get proof', { cause: error })
    }
}

onMounted(async () => {
    if (jwt.value) {
        setLocalJwt(jwt.value)
    }
    else {
        throw new Error('No jwt found')
    }

    await getProof()
    router.push('/home')
})
</script>

<template>
    <div class="flex flex-col items-center justify-center h-screen gap-4">
        <span class="text-xl">Your address is: {{ address }}</span>
        <span class="text-xl">Getting proof for your address...</span>
    </div>
</template>

<style>

</style>
