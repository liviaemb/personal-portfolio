const config = {
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};
export default config;
