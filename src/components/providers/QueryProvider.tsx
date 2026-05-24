"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { persistQueryClient } from "@tanstack/react-query-persist-client";
import { useState, useEffect, type ReactNode } from "react";

const TWO_HOURS_MS = 1000 * 60 * 60 * 2;

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: TWO_HOURS_MS,
        gcTime: TWO_HOURS_MS,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        retry: 1,
      },
    },
  });
}

type QueryProviderProps = {
  children: ReactNode;
};

export function QueryProvider({ children }: QueryProviderProps) {
  const [queryClient] = useState(makeQueryClient);

  useEffect(() => {
    const persister = createAsyncStoragePersister({
      storage: window.localStorage,
      key: "the-irons-query-cache",
    });

    const [unsubscribe] = persistQueryClient({
      queryClient,
      persister,
      maxAge: TWO_HOURS_MS,
      dehydrateOptions: {
        shouldDehydrateQuery: (query) => query.state.status === "success",
      },
    });

    return unsubscribe;
  }, [queryClient]);

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
