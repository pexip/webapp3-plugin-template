import { registerPlugin } from '@pexip/plugin-api'
import { logger } from './logger'

const {
  VITE_PLUGIN_NAME: pluginName,
  VITE_PLUGIN_VERSION: pluginVersion,
  VITE_GIT_HASH: gitHash,
  VITE_BUILD_DATE: buildDate
} = import.meta.env

const [majorVersion] = pluginVersion.split('.')
const version = Number(majorVersion)

logger.info(
  `Webapp3 plugin ${pluginName} v${pluginVersion} (${gitHash}, ${buildDate})`
)

const plugin = await registerPlugin({
  id: pluginName,
  version
})

await plugin.ui.showToast({ message: 'Hello, world!' })
