# vendor/graphile-postgis

`@graphile/postgis` on npm is still 0.2.0, which supports PostGraphile v4 only.
PostGraphile v5 support lives in the unreleased upstream PR [graphile/postgis#66](https://github.com/graphile/postgis/pull/66).
The tarball here is packed from that PR's branch, [`dargmuesli/graphile-postgis#fzy/v5/dargmuesli`](https://github.com/dargmuesli/graphile-postgis/tree/fzy/v5/dargmuesli), at commit `1913e2076412aa18f5511bcd369c310e22ed58c6`.

It narrows typmod-constrained columns, for example `geography(Point,4326)` to `GeographyPoint`, through the `pgCodecs_findModifiedPgCodec` hook that `graphile-build-pg` ships since 5.3.0.
It imports the crystal packages only through `postgraphile`'s re-exports and peers on `postgraphile` alone, so only the registry copy of each crystal package is installed.

Once graphile/postgis#66 is released, replace the `file:` dependency in `package.json` with the published version and delete this directory.

## Re-packing

```sh
gh api repos/dargmuesli/graphile-postgis/tarball/<sha> | tar xz
cd dargmuesli-graphile-postgis-*
npx yarn@1 install --frozen-lockfile
npx yarn@1 build
npm pack --ignore-scripts
```

Copy the resulting `graphile-postgis-0.2.0.tgz` here, run `pnpm install`, and update the commit above.
A successful build does not prove the narrowing works: start the server against a database with a typmod-constrained column and check that its GraphQL type is the narrowed one, not `GeographyInterface` or `GeometryInterface`.
