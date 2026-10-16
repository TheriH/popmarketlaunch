/**
 * Resolve images in src/assets through Vite's asset pipeline.
 * Source file paths aren't publicly available after a production build.
 */
const imageModules = import.meta.glob('./assets/images/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export function imageUrl(sourcePath: string): string {
  const prefix = '/src/assets/images/';
  if (!sourcePath.startsWith(prefix)) return sourcePath;

  const assetKey = './assets/images/' + sourcePath.slice(prefix.length);
  return imageModules[assetKey] ?? sourcePath;
}
