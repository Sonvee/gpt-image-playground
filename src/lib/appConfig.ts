declare global {
  interface Window {
    __APP_CONFIG__?: {
      app_title?: string
      app_title_link?: string
      app_download_show?: boolean
      app_author_show?: boolean
      app_auto_update?: boolean
      app_api_url?: string
      app_response_format?: string
    }
  }
}

const config = typeof window === 'undefined' ? undefined : window.__APP_CONFIG__
const title = config?.app_title
const link = config?.app_title_link

let titleLink = 'https://github.com/CookSleep/gpt_image_playground'
if (typeof link === 'string' && link.trim()) {
  try {
    const url = new URL(link)
    if (url.protocol === 'https:' || url.protocol === 'http:') titleLink = link.trim()
  } catch {
    // 无效地址沿用项目链接。
  }
}

/** 页面启动时从 public/config.js 读取的配置。 */
export const appConfig = {
  app_title: (typeof title === 'string' && title.trim()) || '演练场',
  app_title_link: titleLink,
  app_download_show: config?.app_download_show === true,
  app_author_show: config?.app_author_show === true,
  app_auto_update: config?.app_auto_update === true,
  app_api_url: typeof config?.app_api_url === 'string' ? config.app_api_url.trim() : '',
  app_response_format: config?.app_response_format === 'b64_json' ? 'b64_json' : '',
}
