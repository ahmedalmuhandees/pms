import { apiClient, unwrap } from './client'
import type { ApiResponse, PagedResult, PaginationParams } from '@/types'

export interface Revenue {
  id: string
  name: string
  unitOfMeasure: string
  quantity: number
  unitAmount: number
  totalAmount: number
  revenueDate: string
  notes?: string | null
  complexId: string
  createdAt: string
}

export interface RevenueStats {
  totalAmount: number
  count: number
  averageAmount: number
  filterMonth?: number | null
  filterYear?: number | null
}

export interface RevenueParams extends PaginationParams {
  ComplexId?: string
  Month?: number
  Year?: number
  FromDate?: string
  ToDate?: string
}

export interface CreateRevenuePayload {
  name: string
  unitOfMeasure: string
  quantity: number
  unitAmount: number
  totalAmount?: number | null
  revenueDate?: string | null
  notes?: string | null
  complexId: string
}

export async function getRevenues(params?: RevenueParams) {
  const res = await apiClient.get<ApiResponse<PagedResult<Revenue>>>('/api/Revenues', { params })
  return unwrap(res)
}

export async function getRevenueStats(
  complexId?: string | null,
  month?: number | null,
  year?: number | null,
) {
  const res = await apiClient.get<ApiResponse<RevenueStats>>('/api/Revenues/stats', {
    params: {
      ...(complexId ? { complexId } : {}),
      ...(month != null ? { month } : {}),
      ...(year != null ? { year } : {}),
    },
  })
  return unwrap(res)
}

export async function createRevenue(payload: CreateRevenuePayload) {
  const res = await apiClient.post<ApiResponse<Revenue>>('/api/Revenues', payload)
  return unwrap(res)
}

export async function updateRevenue(id: string, payload: CreateRevenuePayload) {
  const res = await apiClient.put<ApiResponse<Revenue>>(`/api/Revenues/${id}`, payload)
  return unwrap(res)
}

export async function deleteRevenue(id: string) {
  const res = await apiClient.delete<ApiResponse<boolean>>(`/api/Revenues/${id}`)
  return unwrap(res)
}
