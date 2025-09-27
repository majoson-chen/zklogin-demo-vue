import { getFullnodeUrl, SuiClient } from '@mysten/sui/client'

export default function useSuiClient() {
    return new SuiClient({
        network: 'devnet',
        url: getFullnodeUrl('devnet'),
    })
}
