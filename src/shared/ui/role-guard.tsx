import type { FC, PropsWithChildren } from 'react'
import type { UserRole } from 'shared/types'

type RoleGuardProps = PropsWithChildren<{
  role: UserRole | null
  allowedRoles: UserRole[]
}>

export const RoleGuard: FC<RoleGuardProps> = ({ children, role, allowedRoles }) => {
  if (role && !allowedRoles.includes(role)) {
    return null
  }

  return <>{children}</>
}
