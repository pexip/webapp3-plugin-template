import { registerPlugin } from '@pexip/plugin-api'

// eslint-disable-next-line @typescript-eslint/prefer-destructuring -- Vite only replaces the literal `import.meta.env`
const {
  VITE_PLUGIN_NAME: pluginName,
  VITE_PLUGIN_VERSION: pluginVersion,
  VITE_GIT_HASH: gitHash,
  VITE_BUILD_DATE: buildDate
} = import.meta.env

const [majorVersion] = pluginVersion.split('.')
const version = Number(majorVersion)

console.log(
  `Webapp3 plugin ${pluginName} v${pluginVersion} (${gitHash}, ${buildDate})`
)

const plugin = await registerPlugin({
  id: pluginName,
  version
})

await plugin.ui.showToast({ message: 'Hello, world!' })
