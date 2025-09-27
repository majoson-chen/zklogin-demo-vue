// @ts-check
import antfu from '@antfu/eslint-config'
// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
    antfu({
        stylistic: {
            indent: 4,
            quotes: 'single',
            semi: false,
            overrides: {
                'style/curly-newline': ['warn', 'always'],
                'style/indent': ['warn', 4],
            },
        },
        jsonc: true,
        typescript: true,
        vue: true,
        yaml: false,
        rules: {
            'no-console': 'warn',
            'node/prefer-global/process': 'off',
        },
    }),
)
