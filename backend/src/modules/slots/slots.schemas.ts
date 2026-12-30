import { z } from 'zod';

// 2027-02-31 gibi olmayan gunler regex'ten geciyor
function isRealDate(s: string): boolean {
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

export const availableSlotsQuerySchema = z.object({
  staffId: z.coerce.number().int().positive(),
  serviceId: z.coerce.number().int().positive(),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Tarih YYYY-MM-DD olmalı')
    .refine(isRealDate, 'Geçerli bir tarih olmalı'),
  step: z.coerce.number().int().positive().optional(),
});
