import type { Locale } from "@/lib/i18n";

export const intakeImageTypes = ["image/png", "image/jpeg", "image/webp"] as const;
export const intakeImageMaxBytes = 8 * 1024 * 1024;
export const intakeProjectPhotoLimit = 15;

type FileLike = { name: string; size: number; type: string };

export function validateIntakeInput(
  input: {
    business: string;
    email: string;
    phone: string;
    services: string[];
    logo?: FileLike | null;
    hero?: FileLike | null;
    photos?: FileLike[];
  },
  locale: Locale,
) {
  const es = locale === "es";
  const errors: string[] = [];
  if (input.business.trim().length < 2) errors.push(es ? "Ingresa el nombre del negocio." : "Enter the business name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) errors.push(es ? "Ingresa un email válido." : "Enter a valid email address.");
  if (input.phone.replace(/\D/g, "").length < 7) errors.push(es ? "Ingresa un teléfono válido." : "Enter a valid phone number.");
  if (!input.services.length) errors.push(es ? "Agrega al menos un servicio." : "Add at least one service.");
  if ((input.photos?.length ?? 0) > intakeProjectPhotoLimit) errors.push(es ? "Puedes subir hasta 15 fotos de proyectos." : "You can upload up to 15 project photos.");

  const files = [input.logo, input.hero, ...(input.photos ?? [])].filter(Boolean) as FileLike[];
  for (const file of files) {
    if (!intakeImageTypes.includes(file.type as (typeof intakeImageTypes)[number])) {
      errors.push(es ? `${file.name}: usa PNG, JPG o WEBP.` : `${file.name}: use PNG, JPG, or WEBP.`);
    } else if (file.size > intakeImageMaxBytes) {
      errors.push(es ? `${file.name}: el archivo supera 8 MB.` : `${file.name}: the file is larger than 8 MB.`);
    }
  }
  return [...new Set(errors)];
}

