import { createContext, useContext, useState } from 'react'

const AppPortalContext = createContext(null)

// All app-wide fixed portals must use this host instead of document.body.
// The ordinary app retains its original target; the online gate owns the
// alternate host under the same inert boundary as its retained game.
export const useAppPortalHost = () => useContext(AppPortalContext) ?? (typeof document === 'undefined' ? null : document.body)
export const useAppPortalScope = () => useContext(AppPortalContext)?.parentElement ?? (typeof document === 'undefined' ? null : document)

export const AppPortalHost = ({ children }) => {
  const [host, setHost] = useState(null)
  return <>
    <div ref={setHost} data-app-portal-host="" style={{ display: 'contents' }} />
    {host && <AppPortalContext.Provider value={host}>{children}</AppPortalContext.Provider>}
  </>
}
