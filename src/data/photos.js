//GROUP: PHOTOS
const PHOTO_MODULES = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
})

// EVERY PHOTO PATH
export const PHOTO_LIST = Object.values(PHOTO_MODULES)
