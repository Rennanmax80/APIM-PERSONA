'use client'

import {
  createContext,
  useContext,
  useState
} from 'react'

type EnvType =
  | 'DEV'
  | 'QA'
  | 'HML'
  | 'PROD'

const EnvironmentContext =
  createContext<any>(null)

export function EnvironmentProvider({
  children,
}: {
  children: React.ReactNode
}) {

  const [environment, setEnvironment] =
    useState<EnvType>('PROD')

  return (
    <EnvironmentContext.Provider
      value={{
        environment,
        setEnvironment,
      }}
    >
      {children}
    </EnvironmentContext.Provider>
  )
}

export const useEnvironment = () =>
  useContext(EnvironmentContext)