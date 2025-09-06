// export const BASE_URL = "https://server.networkpcb.com"

// // User endpoints
// export const USER_API = `${BASE_URL}/user`
// export const getUserByIdAPI = (id: string) => `${BASE_URL}/user/${id}`
// export const updateUserAPI = (id: string) => `${BASE_URL}/user/${id}`
// export const deleteUserAPI = (id: string) => `${BASE_URL}/user/${id}`
// export const getUserByEmailAPI = (email: string) => `${BASE_URL}/user/${email}`
// export const getUserRolesAPI = (id: string) => `${BASE_URL}/user/${id}/roles`
// export const removeUserRoleAPI = (id: string) => `${BASE_URL}/user/${id}/roles`
// export const assignRoleToUserAPI = (userId: string, roleId: string) => `${BASE_URL}/user/${userId}/roles/${roleId}`
// export const changeUserRoleAPI = (userId: string) => `${BASE_URL}/user/${userId}/role`

// // Authorization endpoints
// export const AUTHORIZATION_API = `${BASE_URL}/authorization`
// export const ROLES_API = `${AUTHORIZATION_API}/roles`
// export const PERMISSIONS_API = `${AUTHORIZATION_API}/permissions`
// export const getRolePermissionsAPI = (roleId: string) => `${ROLES_API}/${roleId}/permissions`
// export const assignPermissionToRoleAPI = (roleId: string) => `${ROLES_API}/${roleId}/permissions`
// export const removePermissionFromRoleAPI = (roleId: string, permissionId: string) =>
//   `${ROLES_API}/${roleId}/permissions/${permissionId}`










export const BASE_URL = "https://server.networkpcb.com"

// User endpoints
export const USER_API = `${BASE_URL}/user`
export const getUserByIdAPI = (id: string) => `${BASE_URL}/user/${id}`
export const updateUserAPI = (id: string) => `${BASE_URL}/user/${id}`
export const deleteUserAPI = (id: string) => `${BASE_URL}/user/${id}`
export const getUserByEmailAPI = (email: string) => `${BASE_URL}/user/${email}`
export const getUserRolesAPI = (id: string) => `${BASE_URL}/user/${id}/roles`
export const removeUserRoleAPI = (id: string) => `${BASE_URL}/user/${id}/roles`
export const assignRoleToUserAPI = (userId: string, roleId: string) => `${BASE_URL}/user/${userId}/roles/${roleId}`
export const changeUserRoleAPI = (userId: string) => `${BASE_URL}/user/${userId}/role`

// Authorization endpoints
export const AUTHORIZATION_API = `${BASE_URL}/authorization`
export const ROLES_API = `${AUTHORIZATION_API}/roles`
export const PERMISSIONS_API = `${AUTHORIZATION_API}/permissions`
export const getRolePermissionsAPI = (roleId: string) => `${ROLES_API}/${roleId}/permissions`
export const assignPermissionToRoleAPI = (roleId: string) => `${ROLES_API}/${roleId}/permissions`
export const removePermissionFromRoleAPI = (roleId: string, permissionId: string) =>
  `${ROLES_API}/${roleId}/permissions/${permissionId}`




export const API_BASE_URL = "https://networkpcb.com"
