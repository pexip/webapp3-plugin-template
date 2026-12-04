import { registerPlugin } from '@pexip/plugin-api'

const { env } = import.meta
const {
  VITE_PLUGIN_NAME: pluginName,
  VITE_PLUGIN_VERSION: pluginVersion,
  VITE_GIT_HASH: gitHash,
  VITE_BUILD_DATE: buildDate
} = env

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
