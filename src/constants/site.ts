export const BUSINESS_EMAIL = 'samson@akiplextechnologies.com';
export const WHATSAPP_NUMBER_DISPLAY = '+1 (579) 302-9215';
export const WHATSAPP_NUMBER_E164 = '+15793029215';
export const WHATSAPP_URL =
  'https://wa.me/15793029215?text=Hi%20Samson%2C%20I%20found%20you%20on%20the%20AKIPLEX%20website%20and%20I%27d%20like%20help%20with%20my%20Shopify%20store.';
export const HOURLY_RATE_DISPLAY = '$15/hour';
export const PRICING_DISCLAIMER = 'Starting prices. Final quote after a free store review, based on scope.';

export const LOGO_URL_1X =
  'https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_160/v1785937575/NEW_LOGO_mdbkmo.png';
export const LOGO_URL_2X =
  'https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_320/v1785937575/NEW_LOGO_mdbkmo.png';

export const FOUNDER_PORTRAIT_URL =
  'https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_600/v1787148002/profile_pic_short_jv0wv1.png';
export const FOUNDER_PORTRAIT_SRCSET =
  'https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_400/v1787148002/profile_pic_short_jv0wv1.png 400w, https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_600/v1787148002/profile_pic_short_jv0wv1.png 600w, https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_900/v1787148002/profile_pic_short_jv0wv1.png 900w';

export const FOUNDER_BANNER_URL =
  'https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_900/v1787147994/profile_pic_long_bjsp6s.jpg';
export const FOUNDER_BANNER_SRCSET =
  'https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_400/v1787147994/profile_pic_long_bjsp6s.jpg 400w, https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_700/v1787147994/profile_pic_long_bjsp6s.jpg 700w, https://res.cloudinary.com/fcxahwnk/image/upload/f_auto,q_auto,w_1000/v1787147994/profile_pic_long_bjsp6s.jpg 1000w';

export function buildCloudinarySrcSet(url: string, widths: number[]): string | undefined {
  if (!url.includes('/image/upload/')) return undefined;

  const [prefix, rest] = url.split('/image/upload/');
  const firstSlash = rest.indexOf('/');
  const firstSeg = firstSlash === -1 ? '' : rest.slice(0, firstSlash);
  const hasTransforms =
    firstSeg.includes('_') && !/^v\d+$/.test(firstSeg);
  const pathAfterUpload = hasTransforms ? rest.slice(firstSlash + 1) : rest;
  const existingParts = hasTransforms
    ? firstSeg
        .split(',')
        .filter((part) => !part.startsWith('w_') && part !== 'f_auto' && part !== 'q_auto')
    : [];

  return widths
    .map((w) => {
      const transformStr = ['f_auto', 'q_auto', ...existingParts, `w_${w}`].join(',');
      return `${prefix}/image/upload/${transformStr}/${pathAfterUpload} ${w}w`;
    })
    .join(', ');
}
