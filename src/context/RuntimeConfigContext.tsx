'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { inferMembersPortalLoginUrlFromHost } from '@/lib/env';
import { MEMBERS_PORTAL_LOGIN_URL } from '@/lib/seo';

interface RuntimeConfigValue {
  membersPortalLoginUrl: string;
}

const RuntimeConfigContext = createContext<RuntimeConfigValue>({
  membersPortalLoginUrl: MEMBERS_PORTAL_LOGIN_URL,
});

interface RuntimeConfigProviderProps {
  membersPortalLoginUrl: string;
  children: React.ReactNode;
}

export function RuntimeConfigProvider({
  membersPortalLoginUrl,
  children,
}: RuntimeConfigProviderProps) {
  const [resolvedLoginUrl, setResolvedLoginUrl] = useState(
    membersPortalLoginUrl || MEMBERS_PORTAL_LOGIN_URL
  );

  useEffect(() => {
    // If no explicit portal URL was provided at build or runtime, safely resolve
    // known local/dev hosts so "Members Login" never falls back to /contact there.
    if (!resolvedLoginUrl || resolvedLoginUrl === '/contact') {
      const inferred = inferMembersPortalLoginUrlFromHost(window.location.hostname);
      if (inferred) {
        setResolvedLoginUrl(inferred);
      }
    }
  }, [resolvedLoginUrl]);

  return (
    <RuntimeConfigContext.Provider value={{ membersPortalLoginUrl: resolvedLoginUrl }}>
      {children}
    </RuntimeConfigContext.Provider>
  );
}

export function useMembersPortalLoginUrl(): string {
  return useContext(RuntimeConfigContext).membersPortalLoginUrl;
}
