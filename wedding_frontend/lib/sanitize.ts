/**
 * Strict HTML sanitizer for rich-text vendor descriptions (Quill HTML).
 * Strips dangerous tags (script, iframe, object, embed, form, style, link, meta),
 * inline event handlers (on*), and unsafe protocols (javascript:, vbscript:, data:).
 */
export function sanitizeHtml(html?: string | null): string {
         if (!html) return '';

         let clean = html;

         // Remove dangerous container tags and their contents
         clean = clean.replace(/<(script|style|iframe|object|embed|noscript|svg|math)[^>]*>[\s\S]*?<\/\1>/gi, '');
         // Remove self-closing or unclosed dangerous tags
         clean = clean.replace(/<\/?(script|style|iframe|object|embed|form|input|button|textarea|select|meta|link|base|svg|math)[^>]*\/?>/gi, '');

         // Strip inline event handlers (onload=, onerror=, onclick=, etc.)
         clean = clean.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');

         // Strip javascript:, vbscript:, and data: URIs inside href/src/action attributes
         clean = clean.replace(
                  /\s+(href|src|xlink:href|action|formaction)\s*=\s*(?:"\s*(?:javascript|vbscript|data):[^"]*"|'\s*(?:javascript|vbscript|data):[^']*'|[^\s>]*?(?:javascript|vbscript|data):[^\s>]*)/gi,
                  ''
         );

         return clean;
}
