import { z } from 'zod';

// slotlar dakika hassasiyetinde, saniyeli saat gelirse sonraki slotla cakisiyor
const startAtSchema = z.coerce
  .date()
  .refine((d) => d.getTime() % 60_000 === 0, 'Saat dakika hassasiyetinde olmalı');

export const createAppointmentSchema = z.object({
  staffId: z.number().int().positive(),
  serviceId: z.number().int().positive(),
  startAt: startAtSchema,
  note: z.string().optional(),
});

export const rescheduleSchema = z.object({
  startAt: startAtSchema,
});

export const updateStatusSchema = z.object({
  status: z.enum(['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED']),
});

export const appointmentIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const listQuerySchema = z.object({
  from: z.coerce.date().optional(),
  to: z.coerce.date().optional(),
  staffId: z.coerce.number().int().positive().optional(),
  status: z.enum(['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED']).optional(),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;
