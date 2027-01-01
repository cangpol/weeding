export default {
  reactStrictMode: false,
  async redirects() {
    return [{ source: '/admin.html', destination: '/admin', permanent: false }];
  },
};
