export function decodeBase64Content(content: string): string {
  try {
    const binary = atob(content.replace(/\n/g, ''));
    return new TextDecoder().decode(Uint8Array.from(binary, ch => ch.charCodeAt(0)));
  } catch {
    return content;
  }
}

export function encodeBase64Content(content: string): string {
  const bytes = new TextEncoder().encode(content);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export function getFileExtension(filename: string): string {
  const parts = filename.split('.');
  return parts.length > 1 ? (parts[parts.length - 1]?.toLowerCase() ?? '') : '';
}

const TEXT_EXTENSIONS = new Set([
  // Docs and data
  'txt', 'text', 'md', 'mdx', 'markdown', 'rst', 'adoc', 'asciidoc', 'tex', 'bib', 'wiki',
  'csv', 'tsv', 'log', 'diff', 'patch', 'ipynb', 'srt', 'vtt', 'po', 'pot', 'uri', 'url',
  'json', 'jsonc', 'json5', 'jsonl', 'ndjson', 'geojson', 'webmanifest', 'map',
  'yaml', 'yml', 'toml', 'xml', 'xsd', 'xsl', 'xslt', 'plist', 'svg',
  // Web
  'html', 'htm', 'xhtml', 'css', 'scss', 'sass', 'less', 'styl', 'pcss',
  'ts', 'tsx', 'mts', 'cts', 'js', 'jsx', 'mjs', 'cjs', 'coffee', 'elm',
  'vue', 'svelte', 'astro', 'twig', 'hbs', 'ejs', 'pug', 'liquid', 'njk', 'erb', 'haml',
  'graphql', 'gql', 'php', 'phtml',
  // Languages
  'py', 'pyw', 'pyi', 'pyx', 'rb', 'gemspec', 'rake', 'go', 'rs', 'java', 'kt', 'kts', 'scala', 'sbt',
  'groovy', 'gradle', 'clj', 'cljs', 'cljc', 'edn',
  'c', 'h', 'cc', 'cpp', 'cxx', 'hh', 'hpp', 'hxx', 'inl', 'm', 'mm', 'objc', 'swift',
  'cs', 'csx', 'fs', 'fsi', 'fsx', 'vb', 'dart', 'lua', 'r', 'rmd', 'jl', 'matlab',
  'perl', 'pl', 'pm', 'ex', 'exs', 'eex', 'heex', 'erl', 'hrl', 'hs', 'lhs', 'ml', 'mli',
  'lisp', 'cl', 'el', 'scm', 'rkt', 'pas', 'asm', 's', 'd', 'cr', 'nim', 'zig', 'v', 'sv', 'svh', 'vhd', 'vhdl',
  'f', 'f90', 'f95', 'sol', 'wat', 'wgsl', 'glsl', 'hlsl', 'vert', 'frag', 'cu', 'xquery', 'vim',
  // Shell, build and config
  'sh', 'bash', 'zsh', 'fish', 'ps1', 'psm1', 'psd1', 'bat', 'cmd', 'awk',
  'ini', 'cfg', 'conf', 'config', 'properties', 'env', 'lock', 'service', 'desktop',
  'cmake', 'mk', 'mak', 'bazel', 'bzl', 'dockerfile', 'docker', 'makefile', 'nix',
  'tf', 'tfvars', 'hcl', 'rego', 'proto', 'prisma', 'sql', 'pgsql', 'plsql',
  'sln', 'csproj', 'fsproj', 'vbproj', 'vcxproj', 'props', 'targets', 'resx', 'xaml',
  'pbxproj', 'xcconfig', 'entitlements', 'strings', 'storyboard', 'xib',
  // Dotfiles: the name after the dot is parsed as the extension
  'editorconfig', 'gitignore', 'gitattributes', 'gitmodules', 'gitkeep', 'mailmap',
]);

const TEXT_FILENAMES = new Set([
  'dockerfile', 'containerfile', 'makefile', 'gnumakefile', 'justfile', 'rakefile', 'gemfile',
  'procfile', 'vagrantfile', 'jenkinsfile', 'brewfile', 'podfile', 'fastfile', 'caddyfile',
  'codeowners', 'gitignore', 'gradlew', 'configure', 'version', 'build', 'workspace',
  'go.mod', 'go.sum', 'go.work',
]);

/** Extensionless project docs, including variants such as LICENSE-MIT. */
const TEXT_DOC_RE =
  /^(readme|licen[cs]e|unlicense|copying|copyright|notice|authors|contributors|maintainers|changelog|changes|history|news|todo|install)([-_][^.]*)?$/;

/** .npmrc, .nvmrc, .dockerignore, .prettierignore, .env.example, ... */
const TEXT_DOTFILE_RE = /^\.(?:[\w-]*(?:rc|ignore)|env\.[\w.-]+)$/;

export function isTextFile(filename: string): boolean {
  const lower = filename.toLowerCase();
  return (
    TEXT_EXTENSIONS.has(getFileExtension(lower)) ||
    TEXT_FILENAMES.has(lower) ||
    TEXT_DOC_RE.test(lower) ||
    TEXT_DOTFILE_RE.test(lower)
  );
}

const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'avif']);

export function isImageFile(filename: string): boolean {
  return IMAGE_EXTENSIONS.has(getFileExtension(filename));
}

export function isRasterImageFile(filename: string): boolean {
  const ext = getFileExtension(filename);
  return ext !== 'svg' && IMAGE_EXTENSIONS.has(ext);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export async function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text);
  }
  const el = document.createElement('textarea');
  el.value = text;
  document.body.appendChild(el);
  el.select();
  document.execCommand('copy');
  document.body.removeChild(el);
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function downloadText(content: string, filename: string): void {
  downloadBlob(new Blob([content], { type: 'text/plain' }), filename);
}

export function getLanguage(filename: string): string {
  const ext = getFileExtension(filename);
  const map: Record<string, string> = {
    ts: 'typescript', tsx: 'typescript', js: 'javascript', jsx: 'javascript',
    py: 'python', rb: 'ruby', go: 'go', rs: 'rust', java: 'java',
    c: 'c', cpp: 'cpp', cs: 'csharp', php: 'php', swift: 'swift',
    kt: 'kotlin', dart: 'dart', html: 'html', css: 'css', scss: 'scss',
    json: 'json', yaml: 'yaml', yml: 'yaml', md: 'markdown', mdx: 'markdown',
    xml: 'xml', svg: 'xml', sh: 'bash', bash: 'bash', sql: 'sql',
    graphql: 'graphql', gql: 'graphql', vue: 'vue', toml: 'toml',
  };
  return map[ext] ?? 'text';
}

