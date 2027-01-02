import { AuthRole, AuthUser } from './auth.models';
import { AuthUserDto } from './auth.dto';

const authRoles: readonly AuthRole[] = ['CUSTOMER', 'DEMO', 'ADMIN'];

export function mapAuthUserDto(dto: AuthUserDto): AuthUser {
  if (!isAuthRole(dto.role)) {
    throw new RangeError(`Unsupported account role: ${dto.role}`);
  }
  return {
    id: dto.id,
    name: dto.name,
    email: dto.email,
    role: dto.role,
    canWrite: dto.canWrite,
  };
}

function isAuthRole(role: string): role is AuthRole {
  return authRoles.some((candidate) => candidate === role);
}
