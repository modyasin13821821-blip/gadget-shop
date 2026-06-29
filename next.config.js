/** @type {import('next').NextConfig} */

// نام مخزن گیت‌هاب برای انتشار روی GitHub Pages (Project Pages)
// آدرس نهایی: https://<username>.github.io/gadget-shop
const repoBasePath = "/gadget-shop";

const nextConfig = {
  output: "export", // خروجی کاملاً استاتیک
  reactStrictMode: true,
  trailingSlash: true, // سازگاری مسیرها با GitHub Pages
  basePath: repoBasePath,
  images: {
    unoptimized: true, // در حالت استاتیک، بهینه‌سازی تصویر سمت سرور نداریم
  },
};

module.exports = nextConfig;
