<script lang="ts" setup>
import { coinWithBalance, Transaction } from '@mysten/sui/transactions'
import { MIST_PER_SUI } from '@mysten/sui/utils'
import { genAddressSeed, getZkLoginSignature, jwtToAddress } from '@mysten/sui/zklogin'

const client = useSuiClient()
const jwt = useLocalJwt()
const decodedJwt = useDecodedLocalJwt()
const userSalt = useUserSalt()
const ephemeralKeypair = useEphemeralKeypair()
const loginParams = useLoginParams()
const { maxEpoch } = toRefs(loginParams.value)
const zkProof = getZkProof()
const address = computed(() => {
    return jwtToAddress(jwt.value!, userSalt.value)
})
const suiBalanceMIST = computedAsync(async () => {
    const balance = await client.getBalance({
        owner: address.value,
        coinType: '0x2::sui::SUI',
    })
    return balance.totalBalance
})

async function sendTransaction() {
    const tx = new Transaction()
    const coin = coinWithBalance({
        type: '0x2::sui::SUI',
        balance: MIST_PER_SUI * 50n,
        useGasCoin: true,
    })(tx)

    tx.transferObjects(
        [coin],
        '0xcc05ae5fe806c7df585f5b4bd626a33d14045f2e123e794b16fcfd7949e7f3ef',
    )
    tx.setSender(address.value)

    const { bytes, signature: userSignature } = await tx.sign({
        client,
        signer: ephemeralKeypair,
    })

    const addressSeed = genAddressSeed(
        userSalt.value,
        'sub',
        decodedJwt.value.sub,
        decodedJwt.value.aud,
    ).toString()

    const zkLoginSignature = getZkLoginSignature({
        inputs: {
            ...zkProof,
            addressSeed,
        },
        maxEpoch: maxEpoch.value,
        userSignature,
    })

    await client.executeTransactionBlock({
        transactionBlock: bytes,
        signature: zkLoginSignature,
    })
}
</script>

<template>
    <div class=" flex flex-col items-center justify-center h-screen gap-4">
        <div>
            <span>Your address is: </span>
            <span>{{ address }}</span>
        </div>
        <div>
            <span>Your SUI balance is: </span>
            <span>{{ suiBalanceMIST }}(MIST)</span>
        </div>
        <button class="btn btn-primary" @click="sendTransaction">
            V我50
        </button>
    </div>
</template>

<style>

</style>
