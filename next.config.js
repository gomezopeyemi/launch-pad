/** @type {import('next').NextConfig} */

const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
  options: {
    // Use remark/rehype plugins here if needed
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

const nextConfig = {
  // Support .mdx files as pages
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  
  experimental: {
    // Enable MDX in App Router
    mdxRs: true,
  },
  
  turbopack: {},
};

module.exports = withMDX(nextConfig);
