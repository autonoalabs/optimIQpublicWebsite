'use client';

import React, { createContext, useContext } from 'react';

interface RuntimeConfigValue {
  membersPortalLoginUrl: string;
}

const RuntimeConfigContext = createContext<RuntimeConfigValue>({
  membersPortalLoginUrl: '/contact',
});

interface RuntimeConfigProviderProps {
  membersPortalLoginUrl: string;
  children: React.ReactNode;
}

export function RuntimeConfigProvider({
  membersPortalLoginUrl,
  children,
}: RuntimeConfigProviderProps) {
  return (
    <RuntimeConfigContext.Provider
      value={{ membersPortalLoginUrl: membersPortalLoginUrl || '/contact' }}
    >
      {children}
    </RuntimeConfigContext.Provider>
  );
}

export function useMembersPortalLoginUrl(): string {
  return useContext(RuntimeConfigContext).membersPortalLoginUrl;
}
