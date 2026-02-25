import { useQuery } from '@tanstack/react-query'
import { getUsers, type User } from '../services/userService'


export const useUsers = () => {
  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: getUsers,
  })
}