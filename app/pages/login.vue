<script lang="ts" setup>
import { generateNonce, generateRandomness } from '@mysten/sui/zklogin'

const client = useSuiClient()
const { epoch: currentEpoch } = await client.getLatestSuiSystemState()

const loginParams = useLoginParams()
loginParams.value.maxEpoch = Number(currentEpoch) + 7 // 7 days for mainnet
loginParams.value.randomness = generateRandomness()
const { maxEpoch, randomness } = toRefs(loginParams.value)

async function getNonce() {
    const ephemeralKeyPair = useEphemeralKeypair()
    return generateNonce(
        ephemeralKeyPair.getPublicKey(),
        maxEpoch.value,
        randomness.value,
    )
}

async function loginWithGoogle() {
    const appConfig = useAppConfig()
    const params = new URLSearchParams({
        client_id: appConfig.clientID.google,
        redirect_uri: `${window.location.origin}/auth/google`,
        response_type: 'id_token',
        scope: 'openid',
        nonce: await getNonce(),
    })
    window.location.replace(
        `https://accounts.google.com/o/oauth2/v2/auth?${params}`,
    )
}
</script>

<template>
    <div class="flex flex-col items-center justify-center h-screen gap-4">
        <span>You haven't logged in yet</span>
        <button class="btn btn-primary" @click="loginWithGoogle">
            Login with Google
        </button>
    </div>
</template>
