import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { Apps } from '@/app/components/apps'
import { DEFAULT_APP_LIST_QUERY, STARRED_APP_LIMIT } from '@/app/components/apps/constants'
import { getQueryClient } from '@/app/get-query-client'
import {
  getServerConsoleClientContext,
  resolveServerConsoleApiUrl,
  serverConsoleQuery,
} from '@/service/server'

/**
 * Prefetch the queries that gate the app catalog render (the app list and
 * the starred app list) so the initial HTML contains the catalog content
 * instead of a skeleton. The query inputs must mirror the defaults used by
 * `AppListCatalog`; when the user lands with non-default filters in the URL
 * the client simply fetches as before. Prefetch errors are swallowed by
 * TanStack Query and the client refetches, so failures only lose the
 * optimization, never the page.
 */
const prefetchAppList = async () => {
  const queryClient = getQueryClient()

  if (!resolveServerConsoleApiUrl('/apps')) return queryClient

  const context = await getServerConsoleClientContext()

  await Promise.all([
    queryClient.prefetchInfiniteQuery(
      serverConsoleQuery.apps.get.infiniteOptions({
        context,
        retry: false,
        input: (pageParam) => ({
          query: {
            ...DEFAULT_APP_LIST_QUERY,
            page: Number(pageParam),
          },
        }),
        getNextPageParam: (lastPage) => (lastPage.has_more ? lastPage.page + 1 : undefined),
        initialPageParam: 1,
      }),
    ),
    queryClient.prefetchQuery(
      serverConsoleQuery.apps.starred.get.queryOptions({
        context,
        retry: false,
        input: {
          query: {
            ...DEFAULT_APP_LIST_QUERY,
            page: 1,
            limit: STARRED_APP_LIMIT,
          },
        },
      }),
    ),
  ])

  return queryClient
}

export default async function AppsPage() {
  const queryClient = await prefetchAppList()

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Apps />
    </HydrationBoundary>
  )
}
