/**
 * Drive Embedder - Size Presets
 * Intuitive size options for all content types
 */

import { ContentCategory, SizeOption, SupportedFileType } from './types';

/**
 * Size presets per content category
 * Designed for non-developers with intuitive labels
 */
export const SIZE_PRESETS: Record<ContentCategory, SizeOption[]> = {
    video: [
        {
            id: 'compact',
            label: 'Compact',
            icon: '🔹',
            description: 'good for inline content',
            width: '60%',
            height: '280px'
        },
        {
            id: 'medium',
            label: 'Medium',
            icon: '🔸',
            description: 'recommended for most use cases',
            width: '80%',
            height: '400px',
            recommended: true
        },
        {
            id: 'large',
            label: 'Large',
            icon: '🔶',
            description: 'for detailed viewing',
            width: '100%',
            height: '500px'
        },
        {
            id: 'fullwidth',
            label: 'Full width',
            icon: '🟠',
            description: 'immersive viewing experience',
            width: '100%',
            height: '600px'
        }
    ],
    document: [
        {
            id: 'compact',
            label: 'Compact',
            icon: '🔹',
            description: 'quick preview',
            width: '70%',
            height: '400px'
        },
        {
            id: 'medium',
            label: 'Medium',
            icon: '🔸',
            description: 'good for reading documents',
            width: '100%',
            height: '500px',
            recommended: true
        },
        {
            id: 'large',
            label: 'Large',
            icon: '🔶',
            description: 'comfortable reading',
            width: '100%',
            height: '650px'
        },
        {
            id: 'fullwidth',
            label: 'Full screen',
            icon: '🟠',
            description: 'full-screen document viewer',
            width: '100%',
            height: '800px'
        }
    ],
    image: [
        {
            id: 'thumbnail',
            label: 'Thumbnail',
            icon: '🔹',
            description: 'small preview image',
            width: '200px',
            height: 'auto'
        },
        {
            id: 'compact',
            label: 'Compact',
            icon: '🔸',
            description: 'suitable for body content',
            width: '400px',
            height: 'auto'
        },
        {
            id: 'medium',
            label: 'Medium',
            icon: '🔶',
            description: 'good for viewing images',
            width: '600px',
            height: 'auto',
            recommended: true
        },
        {
            id: 'large',
            label: 'Large',
            icon: '🟠',
            description: 'for detailed viewing',
            width: '100%',
            height: 'auto'
        }
    ],
    audio: [
        {
            id: 'slim',
            label: 'Slim',
            icon: '🎵',
            description: 'minimal space',
            width: '100%',
            height: '100px',
            recommended: true
        },
        {
            id: 'standard',
            label: 'Standard',
            icon: '🎶',
            description: 'with some padding',
            width: '100%',
            height: '120px'
        }
    ],
    attachment: [
        {
            id: 'chip',
            label: 'Smart chip',
            icon: '🔗',
            description: 'inline Google Drive smart chip link',
            width: 'auto',
            height: 'auto',
            recommended: true
        }
    ]
};

/**
 * Supported file types with their categories and metadata
 */
export const SUPPORTED_FILE_TYPES: SupportedFileType[] = [
    // Video
    { extension: '.mp4', mimeType: 'video/mp4', category: 'video', icon: '🎬', label: 'MP4 video' },
    { extension: '.webm', mimeType: 'video/webm', category: 'video', icon: '🎬', label: 'WebM video' },
    { extension: '.mov', mimeType: 'video/quicktime', category: 'video', icon: '🎬', label: 'QuickTime video' },
    { extension: '.avi', mimeType: 'video/x-msvideo', category: 'video', icon: '🎬', label: 'AVI video' },

    // Audio
    { extension: '.mp3', mimeType: 'audio/mpeg', category: 'audio', icon: '🎵', label: 'MP3 audio' },
    { extension: '.wav', mimeType: 'audio/wav', category: 'audio', icon: '🎵', label: 'WAV audio' },
    { extension: '.ogg', mimeType: 'audio/ogg', category: 'audio', icon: '🎵', label: 'OGG audio' },
    { extension: '.m4a', mimeType: 'audio/mp4', category: 'audio', icon: '🎵', label: 'M4A audio' },

    // Document
    { extension: '.pdf', mimeType: 'application/pdf', category: 'document', icon: '📄', label: 'PDF document' },

    // Image
    { extension: '.jpg', mimeType: 'image/jpeg', category: 'image', icon: '🖼️', label: 'JPEG image' },
    { extension: '.jpeg', mimeType: 'image/jpeg', category: 'image', icon: '🖼️', label: 'JPEG image' },
    { extension: '.png', mimeType: 'image/png', category: 'image', icon: '🖼️', label: 'PNG image' },
    { extension: '.gif', mimeType: 'image/gif', category: 'image', icon: '🖼️', label: 'GIF image' },
    { extension: '.webp', mimeType: 'image/webp', category: 'image', icon: '🖼️', label: 'WebP image' },
    { extension: '.svg', mimeType: 'image/svg+xml', category: 'image', icon: '🖼️', label: 'SVG image' }
];

const KNOWN_ATTACHMENT_TYPES: Record<string, { mimeType: string; label: string }> = {
    '.json': { mimeType: 'application/json', label: 'JSON file' },
    '.csv': { mimeType: 'text/csv', label: 'CSV file' },
    '.tsv': { mimeType: 'text/tab-separated-values', label: 'TSV file' },
    '.txt': { mimeType: 'text/plain', label: 'Text file' },
    '.log': { mimeType: 'text/plain', label: 'Log file' },
    '.md': { mimeType: 'text/markdown', label: 'Markdown file' },
    '.yaml': { mimeType: 'application/yaml', label: 'YAML file' },
    '.yml': { mimeType: 'application/yaml', label: 'YAML file' },
    '.xml': { mimeType: 'application/xml', label: 'XML file' },
    '.html': { mimeType: 'text/html', label: 'HTML file' },
    '.zip': { mimeType: 'application/zip', label: 'ZIP archive' },
    '.tar': { mimeType: 'application/x-tar', label: 'TAR archive' },
    '.gz': { mimeType: 'application/gzip', label: 'GZIP archive' },
    '.tgz': { mimeType: 'application/gzip', label: 'TGZ archive' },
    '.7z': { mimeType: 'application/x-7z-compressed', label: '7-Zip archive' },
    '.rar': { mimeType: 'application/vnd.rar', label: 'RAR archive' },
    '.doc': { mimeType: 'application/msword', label: 'Word document' },
    '.docx': { mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', label: 'Word document' },
    '.xls': { mimeType: 'application/vnd.ms-excel', label: 'Excel spreadsheet' },
    '.xlsx': { mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', label: 'Excel spreadsheet' },
    '.ppt': { mimeType: 'application/vnd.ms-powerpoint', label: 'PowerPoint presentation' },
    '.pptx': { mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', label: 'PowerPoint presentation' }
};

/**
 * Get file type info from filename or MIME type.
 * Inline-embeddable media/PDF types map to video/audio/image/document;
 * all other files map to 'attachment' (embedded as a Google Smart Chip link).
 */
export function getFileTypeInfo(fileName: string, mimeType?: string): SupportedFileType {
    const dotIndex = fileName.lastIndexOf('.');
    const ext = dotIndex !== -1 ? fileName.toLowerCase().substring(dotIndex) : '';

    if (ext) {
        const byExt = SUPPORTED_FILE_TYPES.find(ft => ft.extension === ext);
        if (byExt) {
            return byExt;
        }
    }

    const normalizedMime = mimeType ? mimeType.toLowerCase().split(';')[0].trim() : '';
    if (normalizedMime) {
        const byMime = SUPPORTED_FILE_TYPES.find(ft => ft.mimeType === normalizedMime);
        if (byMime) {
            return byMime;
        }
    }

    if (ext && KNOWN_ATTACHMENT_TYPES[ext]) {
        const known = KNOWN_ATTACHMENT_TYPES[ext];
        return {
            extension: ext,
            mimeType: normalizedMime || known.mimeType,
            category: 'attachment',
            icon: '📎',
            label: known.label
        };
    }

    return {
        extension: ext,
        mimeType: normalizedMime || 'application/octet-stream',
        category: 'attachment',
        icon: '📎',
        label: ext.length > 1 ? `${ext.slice(1).toUpperCase()} file` : 'File attachment'
    };
}

/**
 * Get size presets for a category
 */
export function getSizePresets(category: ContentCategory): SizeOption[] {
    return SIZE_PRESETS[category] || SIZE_PRESETS.document;
}

/**
 * Get recommended size for a category
 */
export function getRecommendedSize(category: ContentCategory): SizeOption {
    const presets = getSizePresets(category);
    return presets.find(p => p.recommended) || presets[0];
}

/**
 * Get size by ID for a category
 */
export function getSizeById(category: ContentCategory, sizeId: string): SizeOption {
    const presets = getSizePresets(category);
    return presets.find(p => p.id === sizeId) || getRecommendedSize(category);
}

/**
 * Check if file is supported (all file types are supported; non-media files embed as Smart Chips)
 */
export function isFileSupported(_fileName: string, _mimeType?: string): boolean {
    return true;
}

/**
 * Get supported extensions as string for file input (empty = allow all file types)
 */
export function getSupportedExtensions(): string {
    return '';
}

/**
 * Supported extensions array (empty so native file pickers allow selecting any file type)
 */
export const SUPPORTED_EXTENSIONS: string[] = [];

/**
 * Get category icon
 */
export function getCategoryIcon(category: ContentCategory): string {
    const icons: Record<ContentCategory, string> = {
        video: '🎬',
        audio: '🎵',
        document: '📄',
        image: '🖼️',
        attachment: '📎'
    };
    return icons[category];
}

/**
 * Get category label
 */
export function getCategoryLabel(category: ContentCategory): string {
    const labels: Record<ContentCategory, string> = {
        video: 'Video',
        audio: 'Audio',
        document: 'Document',
        image: 'Image',
        attachment: 'Attachment'
    };
    return labels[category];
}
