import React, { createContext, useContext, useState, ReactNode } from 'react'
import { sitePath } from '../utils/sitePath'

type ContextType = {
  setShowTopBackground: (v: boolean) => void
  show: boolean
}

const TopBackgroundContext = createContext<ContextType | undefined>(undefined)

export function TopBackgroundProvider({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false)

  return (
    <div className="relative w-full min-h-screen flex flex-col">
      {show && (
        <div
          className="absolute inset-x-0 top-0 z-0 bg-cover bg-center bg-no-repeat"
          // include navbar extra top bar (40px) in the calc height
          style={{ height: 'calc(625px + 3rem + 40px)', backgroundImage: `url('${sitePath('/assets/5.svg')}')` }}
        />
      )}

      <TopBackgroundContext.Provider value={{ setShowTopBackground: setShow, show }}>
        <div className="relative z-10">{children}</div>
      </TopBackgroundContext.Provider>
    </div>
  )
}

export function useTopBackground() {
  const ctx = useContext(TopBackgroundContext)
  if (!ctx) throw new Error('useTopBackground must be used within TopBackgroundProvider')
  return ctx
}
