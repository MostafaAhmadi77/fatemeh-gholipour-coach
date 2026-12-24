// Booking hooks: open slots + booking (public), coach's bookings & slots, athlete's bookings.
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { bookingsApi, slotsApi } from '@/services/api';
import { queryKeys } from './queryKeys';

export const useOpenSlots = () =>
  useQuery({ queryKey: queryKeys.openSlots, queryFn: bookingsApi.openSlots, staleTime: 10_000 });

/** Any change to bookings refreshes every bookings/slots list. */
function useRefreshBookings() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.bookings });
    queryClient.invalidateQueries({ queryKey: ['slots'] });
  };
}

export function useCreateBooking() {
  const refresh = useRefreshBookings();
  return useMutation({ mutationFn: bookingsApi.create, onSettled: refresh });
}

export const useBookings = () =>
  useQuery({ queryKey: queryKeys.bookings, queryFn: bookingsApi.list, refetchInterval: 30_000 });

export const useMyBookings = () =>
  useQuery({ queryKey: queryKeys.myBookings, queryFn: bookingsApi.mine });

export function useSetBookingStatus() {
  const refresh = useRefreshBookings();
  return useMutation({
    mutationFn: ({ id, status }) => bookingsApi.setStatus(id, status),
    onSuccess: refresh,
  });
}

export const useAllSlots = () => useQuery({ queryKey: queryKeys.slots, queryFn: slotsApi.list });

export function useAddSlots() {
  const refresh = useRefreshBookings();
  return useMutation({
    mutationFn: ({ date, times }) => slotsApi.add(date, times),
    onSuccess: refresh,
  });
}

export function useRemoveSlot() {
  const refresh = useRefreshBookings();
  return useMutation({ mutationFn: slotsApi.remove, onSuccess: refresh });
}
