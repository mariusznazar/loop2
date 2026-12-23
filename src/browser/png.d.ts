// A module of the page may import a PNG file: the build writes its bytes into the bundle as a data
// address (`scripts/build.mjs`), and the import gives that address.
declare module "*.png" {
  const address: string;
  export default address;
}
