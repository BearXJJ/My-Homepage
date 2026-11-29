const images = import.meta.glob('../assets/images/*.webp', {
  eager: true,
  import: 'default',
})

// 根据文件名获取 Vite 处理后的图片地址。
export function getImageUrl(fileName) {
  return images[`../assets/images/${fileName}`]
}
