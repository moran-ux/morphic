import { spawn } from 'node:child_process'
const port = process.env.PORT || '3100'
const env = { ...process.env, ENABLE_AUTH: 'false', ANONYMOUS_USER_ID: 'anonymous-user', OPENAI_API_KEY: 'placeholder-key', OPENAI_COMPATIBLE_API_KEY: 'placeholder-key', OPENAI_COMPATIBLE_API_BASE_URL: 'http://localhost:9/v1', OPENAI_COMPATIBLE_PROVIDER_NAME: 'OpenAI', OPENAI_COMPATIBLE_MODELS: 'gpt-5,gpt-5-mini,o4-mini' }
const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '--webpack', '--port', port], { env, stdio: 'inherit' })
child.on('exit', c => process.exit(c ?? 0))
