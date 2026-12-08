/**
 * Coordonnées de l'ONG, modifiables dans le backoffice (rubrique « Coordonnées », fichier
 * src/content/coordonnees.json) : page Contact, mentions légales, confidentialité, footer et
 * données structurées de l'accueil lisent toutes cette source.
 *
 * Le backoffice n'écrit pas les champs laissés vides : un champ absent, vide ou fait d'espaces
 * vaut `null` (affiché « [à fournir] » là où la page l'attend) et ne casse jamais le build.
 */
import { z } from 'astro/zod';
import raw from '../content/coordonnees.json';
import { parseContent } from '../lib/cms';

/** Adresse de repli si le champ e-mail est vidé (le backoffice l'exige, mais le build ne doit pas casser). */
const DEFAULT_EMAIL = 'contact@homme-environnement.org';

/** Texte facultatif : vide ou absent → `null`. */
const text = z
  .string()
  .nullish()
  .transform((value) => value?.trim() || null);

/** Lien de réseau social : seule une adresse https:// est gardée, sinon `null` (pas affiché). */
const url = text.transform((value) => (value && /^https:\/\/\S+$/.test(value) ? value : null));

const schema = z.object({
  email: text.transform((value) => (value && z.email().safeParse(value).success ? value : DEFAULT_EMAIL)),
  siege: text,
  telephone: text,
  /** Une ligne par élément ; lignes vides retirées, liste vide → `null`. */
  madagascar: z
    .array(z.string().nullish())
    .nullish()
    .transform((lines) => {
      const kept = (lines ?? []).map((line) => line?.trim() ?? '').filter(Boolean);
      return kept.length ? kept : null;
    }),
  reseaux: z
    .object({ facebook: url, linkedin: url, instagram: url })
    .partial()
    .nullish()
    .transform((links) => ({
      linkedin: links?.linkedin ?? null,
      facebook: links?.facebook ?? null,
      instagram: links?.instagram ?? null,
    })),
});

const data = parseContent('src/content/coordonnees.json', schema, raw);

export const COORDONNEES = {
  /** Adresse générale de l'ONG (page Contact, mentions légales, confidentialité, mailto de secours). */
  email: data.email,
  /** Adresse du siège, sur une ligne « rue, code postal ville, France ». */
  headOffice: data.siege,
  /** Adresse du bureau à Madagascar, une ligne par élément. */
  madagascarOffice: data.madagascar,
  /** Téléphone publié dans les mentions légales. */
  phone: data.telephone,
  /** Réseaux sociaux : `null` = pas de compte, lien et pastille non affichés. */
  socials: data.reseaux,
};
