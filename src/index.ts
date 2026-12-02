import { registerPlugin } from '@pexip/plugin-api'

const version = 0

const plugin = await registerPlugin({
  id: 'plugin-template', // TODO: Change this to a unique ID for your plugin
  version
})

await plugin.ui.showToast({ message: 'Hello, world!' })
