// Single source of truth for the catalogue: base + extra species, merged with
// real photos and database metrics pulled from iNaturalist, GBIF and Wikimedia Commons.
import { FAUNA_SPECIES as FAUNA_BASE } from './fauna.js';
import { FLORA_SPECIES as FLORA_BASE } from './flora.js';
import { FAUNA_EXTRA } from './faunaExtra.js';
import { FLORA_EXTRA } from './floraExtra.js';
import { EXTERNAL_DATA } from './externalData.js';

function enrich(sp) {
  const ext = EXTERNAL_DATA[sp.id] || {};
  return {
    ...sp,
    image: ext.image || sp.image,
    photoSource: ext.image ? ext.photoSource : sp.photoSource,
    photoAttribution: ext.photoAttribution || '',
    photoLicense: ext.photoLicense || '',
    // QR → exact GBIF species page when the taxon was matched, otherwise GBIF search
    qrUrl: ext.gbifUrl || sp.qrUrl,
    external: ext,
  };
}

export const FAUNA_SPECIES = [...FAUNA_BASE, ...FAUNA_EXTRA].map(enrich);
export const FLORA_SPECIES = [...FLORA_BASE, ...FLORA_EXTRA].map(enrich);
export const ALL_SPECIES = [...FAUNA_SPECIES, ...FLORA_SPECIES];
