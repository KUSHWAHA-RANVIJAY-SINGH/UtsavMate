'use client';

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';

export const VENDOR_FALLBACK_IMAGE = '/images/vendor-placeholder.svg';

const CONFIGURED_NEXT_IMAGE_HOSTS = new Set([
         'res.cloudinary.com',
         'images.unsplash.com',
         'firebasestorage.googleapis.com',
]);

function isLegacyDeadS3Url(url: string): boolean {
         return /amazonaws\.com/i.test(url);
}

function isConfiguredNextImageHost(url: string): boolean {
         if (url.startsWith('/')) return true;
         try {
                  const { hostname } = new URL(url);
                  return CONFIGURED_NEXT_IMAGE_HOSTS.has(hostname);
         } catch {
                  return false;
         }
}

interface SafeImageProps extends Omit<ImageProps, 'src' | 'onError'> {
    src?: string | null;
    fallbackSrc?: string;
    onImageError?: () => void;
}

/**
 * Next.js Image wrapper with graceful fallback for broken/legacy S3 image URLs
 * and protection against next-image-unconfigured-host runtime errors.
 */
export default function SafeImage({
    src,
    fallbackSrc = VENDOR_FALLBACK_IMAGE,
    onImageError,
    alt,
    ...props
}: SafeImageProps) {
         const [failedSrc, setFailedSrc] = useState<string | null>(null);

         const shouldUseFallback =
                  !src || isLegacyDeadS3Url(src) || failedSrc === src;
         const imgSrc = shouldUseFallback ? fallbackSrc : src;
         const shouldBypassOptimizer =
                  props.unoptimized ||
                  imgSrc === fallbackSrc ||
                  !isConfiguredNextImageHost(imgSrc);

         return (
                  <Image
                           {...props}
                           src={imgSrc}
                           alt={alt}
                           unoptimized={shouldBypassOptimizer}
                           onError={() => {
                                    if (src && failedSrc !== src) {
                                             setFailedSrc(src);
                                             onImageError?.();
                                    }
                           }}
                  />
         );
}
