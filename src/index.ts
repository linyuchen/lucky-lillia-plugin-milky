import type {} from '@luckylillia-dev/plugin-nt-protocol/contracts'
import type {} from '@luckylillia-dev/plugin-sdk'
import { Context } from 'cordis'
import MilkyAdapter, { type MilkyConnectionStatus } from './adapter.js'
import { Config, validateListener } from './settings.js'
import { prepareTempDir } from './support/temp.js'

export { Config, type MilkyConnectionStatus }
export const name = '@luckylillia-dev/plugin-milky'
export const inject = MilkyAdapter.inject

export async function apply(ctx: Context, config: Config) {
  validateListener(config)
  await prepareTempDir()
  await ctx.plugin(MilkyAdapter, { ...config, webhook: { ...config.webhook, urls: config.webhook.urls.filter(url => url.trim()) } })
}
