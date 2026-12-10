import { spawn } from 'node:child_process'
import { resolve } from 'node:path'
const port = process.env.PORT || '3000'
const env = { ...process.env, ENABLE_AUTH: 'false', ANONYMOUS_USER_ID: 'anonymous-user', OPENAI_API_KEY: 'placeholder-key', NEXT_FONT_GOOGLE_MOCKED_RESPONSES: resolve('__spring_canvas__/font-mock.js') }
const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '--port', port], { env, stdio: 'inherit' })
child.on('exit', c => process.exit(c ?? 0))
