import { ReactNode } from 'react'

export default function StudioLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="h-screen flex flex-col">
      {children}
    </div>
  )
}
