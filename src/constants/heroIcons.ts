const heroIcons = import.meta.glob<string>('@/assets/icons/heroes/*.png', {
  eager: true,
  import: 'default',
  query: '?url'
})

export const HERO_ICONS_BY_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(heroIcons).map(([path, url]) => [
    path.split('/').pop()?.replace('.png', ''),
    url
  ])
)


export const toSlug = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, '_')