import type { GetAppsData } from '@dify/contracts/api/console/apps/types.gen'
import { cn } from '@langgenius/dify-ui/cn'
import { MAIN_NAV_APP_CARD_GRID_CLASS_NAME } from '@/app/components/main-nav/app-card-grid'

export const APP_LIST_SEARCH_DEBOUNCE_MS = 500
export const APP_LIST_GRID_CLASS_NAME = cn('gap-2.5 px-8 pt-2', MAIN_NAV_APP_CARD_GRID_CLASS_NAME)

export const STARRED_APP_LIMIT = 100

/**
 * Default (unfiltered) app list query. The server prefetch in
 * `app/(commonLayout)/apps/page.tsx` and the client queries in
 * `AppListCatalog` must build their inputs from this object so the
 * TanStack Query keys stay identical and the dehydrated data hydrates.
 */
export const DEFAULT_APP_LIST_QUERY = {
  page: 1,
  limit: 30,
  name: '',
  sort_by: 'last_modified',
} as const satisfies NonNullable<GetAppsData['query']>
