## [3.9.9](https://github.com/maevsi/postgraphile/compare/3.9.8...3.9.9) (2026-12-19)

### Bug Fixes

* **postgis:** only publish geometry types that a field can return ([#91](https://github.com/maevsi/postgraphile/issues/91)) ([046f4bd](https://github.com/maevsi/postgraphile/commit/046f4bd9dd4b17cf72b1dfd8c09e955068bf3175))

## [3.9.8](https://github.com/maevsi/postgraphile/compare/3.9.7...3.9.8) (2026-12-18)

### Bug Fixes

* **docker:** refresh base images ([7e7b33a](https://github.com/maevsi/postgraphile/commit/7e7b33a959f1cde245a9e071ce3f784eab01e705))

## [3.9.7](https://github.com/maevsi/postgraphile/compare/3.9.6...3.9.7) (2026-12-16)

### Bug Fixes

* **docker:** resolve dockerfile lint findings ([#90](https://github.com/maevsi/postgraphile/issues/90)) ([e1228b2](https://github.com/maevsi/postgraphile/commit/e1228b21187f5781fe91cec89356cb1b3f0dd62b))

## [3.9.6](https://github.com/maevsi/postgraphile/compare/3.9.5...3.9.6) (2026-12-14)

### Bug Fixes

* **deps:** update all non-major dependencies ([a243d40](https://github.com/maevsi/postgraphile/commit/a243d403fbc0b8ca7501a716708fa2b288635ee1))

## [3.9.5](https://github.com/maevsi/postgraphile/compare/3.9.4...3.9.5) (2026-12-13)

### Bug Fixes

* **sentry:** pin every data collection category ([#89](https://github.com/maevsi/postgraphile/issues/89)) ([4aeadb7](https://github.com/maevsi/postgraphile/commit/4aeadb7dd44bd285c43329e5cf637944a886f9eb))

## [3.9.4](https://github.com/maevsi/postgraphile/compare/3.9.3...3.9.4) (2026-12-13)

### Bug Fixes

* **deps:** replace vendored crystal build with postgraphile 5.3.0 ([#88](https://github.com/maevsi/postgraphile/issues/88)) ([e37e4f0](https://github.com/maevsi/postgraphile/commit/e37e4f008e40311e26478bbaf53002ddc7d78f4e))

## [3.9.3](https://github.com/maevsi/postgraphile/compare/3.9.2...3.9.3) (2026-12-07)

### Bug Fixes

* **deps:** update all non-major dependencies ([ce5daee](https://github.com/maevsi/postgraphile/commit/ce5daeebca1484740ab37653d1c078233a44f0fb))

## [3.9.2](https://github.com/maevsi/postgraphile/compare/3.9.1...3.9.2) (2026-12-07)

### Bug Fixes

* **deps:** update ghcr.io/maevsi/sqitch docker tag to v15 ([#85](https://github.com/maevsi/postgraphile/issues/85)) ([b049e6d](https://github.com/maevsi/postgraphile/commit/b049e6df6bc31e7e6433ceb4a2d39117a69d2a8f))

## [3.9.1](https://github.com/maevsi/postgraphile/compare/3.9.0...3.9.1) (2026-12-04)

### Bug Fixes

* **moderation:** decide by category scores instead of the flagged verdict ([#83](https://github.com/maevsi/postgraphile/issues/83)) ([a4c3a43](https://github.com/maevsi/postgraphile/commit/a4c3a434375853e8331bbf2583cbc9962c818516))

## [3.9.0](https://github.com/maevsi/postgraphile/compare/3.8.0...3.9.0) (2026-12-04)

### Features

* **limit:** reject too deep queries and too large page sizes ([#80](https://github.com/maevsi/postgraphile/issues/80)) ([7633554](https://github.com/maevsi/postgraphile/commit/76335543a3d46e335ef5058db59931218cf5ae22))

## [3.8.0](https://github.com/maevsi/postgraphile/compare/3.7.0...3.8.0) (2026-12-04)

### Features

* **guest:** add own condition ([#79](https://github.com/maevsi/postgraphile/issues/79)) ([0378486](https://github.com/maevsi/postgraphile/commit/0378486c4cb4f8eaee3b3107f2e54ffd0829d440))

## [3.7.0](https://github.com/maevsi/postgraphile/compare/3.6.0...3.7.0) (2026-12-01)

### Features

* **event:** add category condition ([#78](https://github.com/maevsi/postgraphile/issues/78)) ([31a7d89](https://github.com/maevsi/postgraphile/commit/31a7d89d94debf865ec4bb3f043dc7920f30bf56))

## [3.6.0](https://github.com/maevsi/postgraphile/compare/3.5.3...3.6.0) (2026-12-01)

### Features

* **event:** add draft condition ([#77](https://github.com/maevsi/postgraphile/issues/77)) ([20d1b67](https://github.com/maevsi/postgraphile/commit/20d1b67cbe6544c054d622edaf3b90f02554d640))

## [3.5.3](https://github.com/maevsi/postgraphile/compare/3.5.2...3.5.3) (2026-11-30)

### Bug Fixes

* **deps:** update all non-major dependencies ([b25cc58](https://github.com/maevsi/postgraphile/commit/b25cc58946aa43a69269ae02fe88168ffca24818))

## [3.5.2](https://github.com/maevsi/postgraphile/compare/3.5.1...3.5.2) (2026-11-25)

### Bug Fixes

* **config:** reload schema on change in production ([#76](https://github.com/maevsi/postgraphile/issues/76)) ([f85bbad](https://github.com/maevsi/postgraphile/commit/f85bbadf88aba9ed0a137194c2270f80425fd8ec))

## [3.5.1](https://github.com/maevsi/postgraphile/compare/3.5.0...3.5.1) (2026-11-23)

### Bug Fixes

* **deps:** update all non-major dependencies ([c2c4656](https://github.com/maevsi/postgraphile/commit/c2c46562f9daa74c55c703664aeab1c3772c491e))

## [3.5.0](https://github.com/maevsi/postgraphile/compare/3.4.1...3.5.0) (2026-11-22)

### Features

* **moderation:** filter event and account text ([#74](https://github.com/maevsi/postgraphile/issues/74)) ([8559e4f](https://github.com/maevsi/postgraphile/commit/8559e4f91b2b2cadd6a178b675255ba73d1f939e))

## [3.4.1](https://github.com/maevsi/postgraphile/compare/3.4.0...3.4.1) (2026-11-22)

### Bug Fixes

* **docker:** forward stop signals to the server ([#72](https://github.com/maevsi/postgraphile/issues/72)) ([d520ae7](https://github.com/maevsi/postgraphile/commit/d520ae71f9b419958c98ddd8ce7deb66ac89d7d9))

## [3.4.0](https://github.com/maevsi/postgraphile/compare/3.3.0...3.4.0) (2026-11-20)

### Features

* **event:** add search condition ([#69](https://github.com/maevsi/postgraphile/issues/69)) ([49c8026](https://github.com/maevsi/postgraphile/commit/49c802641b6ae6f24e67feb7b71fd7fda5852a9a))

## [3.3.0](https://github.com/maevsi/postgraphile/compare/3.2.0...3.3.0) (2026-11-20)

### Features

* **event:** add invited condition ([#68](https://github.com/maevsi/postgraphile/issues/68)) ([d1fc691](https://github.com/maevsi/postgraphile/commit/d1fc69107e797d186e1e2156a5631efa716d44fd))

## [3.2.0](https://github.com/maevsi/postgraphile/compare/3.1.0...3.2.0) (2026-11-19)

### Features

* **event:** add attending condition ([#67](https://github.com/maevsi/postgraphile/issues/67)) ([9a76a06](https://github.com/maevsi/postgraphile/commit/9a76a06788e6c2000528955d52b82bdbb735cb36))

## [3.1.0](https://github.com/maevsi/postgraphile/compare/3.0.0...3.1.0) (2026-11-16)

### Features

* **event:** add conditions for ended events and time ranges ([#63](https://github.com/maevsi/postgraphile/issues/63)) ([d853e81](https://github.com/maevsi/postgraphile/commit/d853e81394ba2d8ba8a88dbbe3efc5106c670235))

## [3.0.0](https://github.com/maevsi/postgraphile/compare/2.3.3...3.0.0) (2026-11-09)

### ⚠ BREAKING CHANGES

* configure schema, port, default role, and presets via environment (#54)
* **turnstile:** protect by smart tag (#46)
* **account:** reject weak passwords on registration and change (#40)

### Features

* **account:** reject weak passwords on registration and change ([#40](https://github.com/maevsi/postgraphile/issues/40)) ([b65342f](https://github.com/maevsi/postgraphile/commit/b65342ff53d09240ee8441f2a19bbacd20d460c8))
* configure schema, port, default role, and presets via environment ([#54](https://github.com/maevsi/postgraphile/issues/54)) ([dbf4ae8](https://github.com/maevsi/postgraphile/commit/dbf4ae8be988062ef9e9298eaab10c06d6b5b2a4))
* **turnstile:** protect by smart tag ([#46](https://github.com/maevsi/postgraphile/issues/46)) ([00a6f4a](https://github.com/maevsi/postgraphile/commit/00a6f4aed3371f518672ce3ac1edb7ef9d00a46b))

## [3.0.0-beta.4](https://github.com/maevsi/postgraphile/compare/3.0.0-beta.3...3.0.0-beta.4) (2026-11-09)

### Features

* **sentry:** migrate to sdk v11 ([#50](https://github.com/maevsi/postgraphile/issues/50)) ([3356cc2](https://github.com/maevsi/postgraphile/commit/3356cc20ab08a2bf4dd281a89af5a676a8be08cc))

### Bug Fixes

* schedule release ([baceb33](https://github.com/maevsi/postgraphile/commit/baceb3356267049ffc0ff4c829947a79d81ed82e))
* schedule release ([c6820b8](https://github.com/maevsi/postgraphile/commit/c6820b85b415d659a439ab0177744e38820a85d8))
* schedule release ([14bfbe6](https://github.com/maevsi/postgraphile/commit/14bfbe68c011b075cc015c695574b58d362a6747))
* schedule release ([8f1a799](https://github.com/maevsi/postgraphile/commit/8f1a799fc550874253d147bff0df21fff9eef2db))
* schedule release ([ef2f80b](https://github.com/maevsi/postgraphile/commit/ef2f80ba6edb9186121dc2bcfdde5390e52ef934))

## [3.0.0-beta.3](https://github.com/maevsi/postgraphile/compare/3.0.0-beta.2...3.0.0-beta.3) (2026-10-24)

### ⚠ BREAKING CHANGES

* configure schema, port, default role, and presets via environment (#54)

### Features

* configure schema, port, default role, and presets via environment ([#54](https://github.com/maevsi/postgraphile/issues/54)) ([dbf4ae8](https://github.com/maevsi/postgraphile/commit/dbf4ae8be988062ef9e9298eaab10c06d6b5b2a4))

## [3.0.0-beta.2](https://github.com/maevsi/postgraphile/compare/3.0.0-beta.1...3.0.0-beta.2) (2026-08-27)

### ⚠ BREAKING CHANGES

* **turnstile:** protect by smart tag (#46)

### Features

* **turnstile:** protect by smart tag ([#46](https://github.com/maevsi/postgraphile/issues/46)) ([00a6f4a](https://github.com/maevsi/postgraphile/commit/00a6f4aed3371f518672ce3ac1edb7ef9d00a46b))

### Bug Fixes

* schedule release ([90a601e](https://github.com/maevsi/postgraphile/commit/90a601e29ee53b6d2cbb0f7640dfa2da769d157c))

## [3.0.0-beta.1](https://github.com/maevsi/postgraphile/compare/2.2.3...3.0.0-beta.1) (2026-08-17)
## [2.3.3](https://github.com/maevsi/postgraphile/compare/2.3.2...2.3.3) (2026-11-05)

### Bug Fixes

* schedule release ([baceb33](https://github.com/maevsi/postgraphile/commit/baceb3356267049ffc0ff4c829947a79d81ed82e))

## [2.3.2](https://github.com/maevsi/postgraphile/compare/2.3.1...2.3.2) (2026-10-22)

### Bug Fixes

* schedule release ([c6820b8](https://github.com/maevsi/postgraphile/commit/c6820b85b415d659a439ab0177744e38820a85d8))

## [2.3.1](https://github.com/maevsi/postgraphile/compare/2.3.0...2.3.1) (2026-10-12)

### Bug Fixes

* schedule release ([14bfbe6](https://github.com/maevsi/postgraphile/commit/14bfbe68c011b075cc015c695574b58d362a6747))

## [2.3.0](https://github.com/maevsi/postgraphile/compare/2.2.6...2.3.0) (2026-09-28)

### Features

* **sentry:** migrate to sdk v11 ([#50](https://github.com/maevsi/postgraphile/issues/50)) ([3356cc2](https://github.com/maevsi/postgraphile/commit/3356cc20ab08a2bf4dd281a89af5a676a8be08cc))

## [2.2.6](https://github.com/maevsi/postgraphile/compare/2.2.5...2.2.6) (2026-09-19)

### Bug Fixes

* schedule release ([8f1a799](https://github.com/maevsi/postgraphile/commit/8f1a799fc550874253d147bff0df21fff9eef2db))

## [2.2.5](https://github.com/maevsi/postgraphile/compare/2.2.4...2.2.5) (2026-09-10)

### Bug Fixes

* schedule release ([ef2f80b](https://github.com/maevsi/postgraphile/commit/ef2f80ba6edb9186121dc2bcfdde5390e52ef934))

## [2.2.4](https://github.com/maevsi/postgraphile/compare/2.2.3...2.2.4) (2026-08-27)

### Bug Fixes

* schedule release ([90a601e](https://github.com/maevsi/postgraphile/commit/90a601e29ee53b6d2cbb0f7640dfa2da769d157c))

## [2.2.3](https://github.com/maevsi/postgraphile/compare/2.2.2...2.2.3) (2026-08-13)

## [2.2.2](https://github.com/maevsi/postgraphile/compare/2.2.1...2.2.2) (2026-08-12)

## [2.2.1](https://github.com/maevsi/postgraphile/compare/2.2.0...2.2.1) (2026-08-06)

## [2.2.0](https://github.com/maevsi/postgraphile/compare/2.1.10...2.2.0) (2026-07-27)

## [2.2.0-beta.3](https://github.com/maevsi/postgraphile/compare/2.2.0-beta.2...2.2.0-beta.3) (2026-07-27)

## [2.2.0-beta.2](https://github.com/maevsi/postgraphile/compare/2.2.0-beta.1...2.2.0-beta.2) (2026-07-27)

## [2.2.0-beta.1](https://github.com/maevsi/postgraphile/compare/2.1.10...2.2.0-beta.1) (2026-07-27)

## [2.1.10](https://github.com/maevsi/postgraphile/compare/2.1.9...2.1.10) (2026-07-21)

## [2.1.9](https://github.com/maevsi/postgraphile/compare/2.1.8...2.1.9) (2026-07-20)

## [2.1.8](https://github.com/maevsi/postgraphile/compare/2.1.7...2.1.8) (2026-07-20)

## [2.1.7](https://github.com/maevsi/postgraphile/compare/2.1.6...2.1.7) (2026-07-11)

## [2.1.6](https://github.com/maevsi/postgraphile/compare/2.1.5...2.1.6) (2026-07-02)

## [2.1.5](https://github.com/maevsi/postgraphile/compare/2.1.4...2.1.5) (2026-06-18)

### Bug Fixes

* schedule release ([429371b](https://github.com/maevsi/postgraphile/commit/429371b457d5c5cd0410d4202f96675465c7e7e0))

## [2.1.4](https://github.com/maevsi/postgraphile/compare/2.1.3...2.1.4) (2026-06-04)

### Bug Fixes

* schedule release ([266bac5](https://github.com/maevsi/postgraphile/commit/266bac528f02a4f3ad4c520ff73cc35b26b79f12))

## [2.1.3](https://github.com/maevsi/postgraphile/compare/2.1.2...2.1.3) (2026-05-28)

### Bug Fixes

* **docker:** initialize corepack ([b048294](https://github.com/maevsi/postgraphile/commit/b048294b12bb0d29cda7fefeb80d5560917c03b6))

## [2.1.2](https://github.com/maevsi/postgraphile/compare/2.1.1...2.1.2) (2026-05-28)

### Bug Fixes

* **docker:** correct production user ([5c2ac95](https://github.com/maevsi/postgraphile/commit/5c2ac95b0b2c74ea18fc981bcbb1a2f70b05b8f2))

## [2.1.1](https://github.com/maevsi/postgraphile/compare/2.1.0...2.1.1) (2026-05-28)

### Bug Fixes

* **deps:** update dargmuesli/github-actions to v5.4.0 ([eb4acb1](https://github.com/maevsi/postgraphile/commit/eb4acb15dab176f9e042d0cc1f7180f8653e6143))

## [2.1.0](https://github.com/maevsi/postgraphile/compare/2.0.5...2.1.0) (2026-05-27)

### Features

* **presets:** add turnstile ([17c7b28](https://github.com/maevsi/postgraphile/commit/17c7b28d07265ae9a9fd0fdd1d46845ff1f06d59))

## [2.0.5](https://github.com/maevsi/postgraphile/compare/2.0.4...2.0.5) (2026-05-21)

### Bug Fixes

* schedule release ([08d535e](https://github.com/maevsi/postgraphile/commit/08d535e15ce1d5998d2a69140c43830641cf64b8))

## [2.0.4](https://github.com/maevsi/postgraphile/compare/2.0.3...2.0.4) (2026-05-14)

### Bug Fixes

* schedule release ([3e6e03d](https://github.com/maevsi/postgraphile/commit/3e6e03d7dcba4d480665e5ab88b2abc2a1b7d47c))

## [2.0.3](https://github.com/maevsi/postgraphile/compare/2.0.2...2.0.3) (2026-04-30)

### Bug Fixes

* schedule release ([c095190](https://github.com/maevsi/postgraphile/commit/c0951904b216d95f1f6f5359be3848b74117ae0c))

## [2.0.2](https://github.com/maevsi/postgraphile/compare/2.0.1...2.0.2) (2026-04-16)

### Bug Fixes

* schedule release ([6defd7c](https://github.com/maevsi/postgraphile/commit/6defd7c5cba8ffb03ab484f6659b8eb02da48f66))

## [2.0.1](https://github.com/maevsi/postgraphile/compare/2.0.0...2.0.1) (2026-04-07)

### Bug Fixes

* schedule release ([9498bd2](https://github.com/maevsi/postgraphile/commit/9498bd2e40a868de8a9329af055c68f6b2211252))

## [2.0.0](https://github.com/maevsi/postgraphile/compare/1.0.21...2.0.0) (2026-04-02)

### ⚠ BREAKING CHANGES

* **jwt:** use ecdsa key
* **postgraphile:** upgrade to v5

### Features

* **jwt:** use ecdsa key ([65b70d1](https://github.com/maevsi/postgraphile/commit/65b70d1365b8f5871042fc8e562d09b234116408))
* **package:** update description ([8ca4eae](https://github.com/maevsi/postgraphile/commit/8ca4eae7077cb47685c8bb0386e8461102b94232))
* **postgraphile:** upgrade to v5 ([892c80b](https://github.com/maevsi/postgraphile/commit/892c80bde0d35725a01f204f87fd8d78159682b8))

### Bug Fixes

* **ci:** update package version ([2cee61d](https://github.com/maevsi/postgraphile/commit/2cee61d162d4be6d14cfe218c013c464f8fe05a8))
* **deps:** update postgraphile ([b84ee8c](https://github.com/maevsi/postgraphile/commit/b84ee8cce462bf0573408fc436163934715ae71b))
* **docker:** streamline entrypoint ([652fd00](https://github.com/maevsi/postgraphile/commit/652fd00895437de3f8be89c025d49381ee356854))
* **grafast:** correct context claim value encoding ([369cfe9](https://github.com/maevsi/postgraphile/commit/369cfe9981f87fc85e14f2496af13c94877c6592))
* **postgis:** update plugin with geojson/srid fix ([59bf0c5](https://github.com/maevsi/postgraphile/commit/59bf0c5415e07617160475d8398e25ecd4d3f2e7))
* **postgres:** readd connection string ([f3f7d82](https://github.com/maevsi/postgraphile/commit/f3f7d82cbf2dc363c76b2f2c198e2015746dc6f5))

## [2.0.0-beta.9](https://github.com/maevsi/postgraphile/compare/2.0.0-beta.8...2.0.0-beta.9) (2026-04-02)

### Features

* **package:** update description ([8ca4eae](https://github.com/maevsi/postgraphile/commit/8ca4eae7077cb47685c8bb0386e8461102b94232))

## [2.0.0-beta.8](https://github.com/maevsi/postgraphile/compare/2.0.0-beta.7...2.0.0-beta.8) (2026-04-02)

### Bug Fixes

* **ci:** update package version ([2cee61d](https://github.com/maevsi/postgraphile/commit/2cee61d162d4be6d14cfe218c013c464f8fe05a8))
* **docker:** streamline entrypoint ([652fd00](https://github.com/maevsi/postgraphile/commit/652fd00895437de3f8be89c025d49381ee356854))

## [2.0.0-beta.7](https://github.com/maevsi/postgraphile/compare/2.0.0-beta.6...2.0.0-beta.7) (2026-04-02)

### Bug Fixes

* schedule release ([65f684f](https://github.com/maevsi/postgraphile/commit/65f684f7db2e3997f68dba3ff36f5b4eb82430f3))
* schedule release ([5f7b799](https://github.com/maevsi/postgraphile/commit/5f7b79993efba96442d7aad7f5e09ca63043e63f))

## [2.0.0-beta.6](https://github.com/maevsi/postgraphile/compare/2.0.0-beta.5...2.0.0-beta.6) (2026-03-14)

### ⚠ BREAKING CHANGES

* **jwt:** use ecdsa key

### Features

* **jwt:** use ecdsa key ([65b70d1](https://github.com/maevsi/postgraphile/commit/65b70d1365b8f5871042fc8e562d09b234116408))

## [2.0.0-beta.5](https://github.com/maevsi/postgraphile/compare/2.0.0-beta.4...2.0.0-beta.5) (2026-03-14)

### Bug Fixes

* **deps:** update postgraphile ([b84ee8c](https://github.com/maevsi/postgraphile/commit/b84ee8cce462bf0573408fc436163934715ae71b))

## [2.0.0-beta.4](https://github.com/maevsi/postgraphile/compare/2.0.0-beta.3...2.0.0-beta.4) (2026-02-26)

### Bug Fixes

* **grafast:** correct context claim value encoding ([369cfe9](https://github.com/maevsi/postgraphile/commit/369cfe9981f87fc85e14f2496af13c94877c6592))

## [2.0.0-beta.3](https://github.com/maevsi/postgraphile/compare/2.0.0-beta.2...2.0.0-beta.3) (2026-02-24)

### Bug Fixes

* **postgis:** update plugin with geojson/srid fix ([59bf0c5](https://github.com/maevsi/postgraphile/commit/59bf0c5415e07617160475d8398e25ecd4d3f2e7))

## [2.0.0-beta.2](https://github.com/maevsi/postgraphile/compare/2.0.0-beta.1...2.0.0-beta.2) (2026-02-20)

### Bug Fixes

* **postgres:** readd connection string ([f3f7d82](https://github.com/maevsi/postgraphile/commit/f3f7d82cbf2dc363c76b2f2c198e2015746dc6f5))

## [2.0.0-beta.1](https://github.com/maevsi/postgraphile/compare/1.0.19...2.0.0-beta.1) (2026-02-20)

### ⚠ BREAKING CHANGES

* **postgraphile:** upgrade to v5

### Features

* **postgraphile:** upgrade to v5 ([892c80b](https://github.com/maevsi/postgraphile/commit/892c80bde0d35725a01f204f87fd8d78159682b8))

## [1.0.21](https://github.com/maevsi/postgraphile/compare/1.0.20...1.0.21) (2026-03-26)

### Bug Fixes

* schedule release ([65f684f](https://github.com/maevsi/postgraphile/commit/65f684f7db2e3997f68dba3ff36f5b4eb82430f3))

## [1.0.20](https://github.com/maevsi/postgraphile/compare/1.0.19...1.0.20) (2026-03-12)

### Bug Fixes

* schedule release ([5f7b799](https://github.com/maevsi/postgraphile/commit/5f7b79993efba96442d7aad7f5e09ca63043e63f))

## [1.0.19](https://github.com/maevsi/postgraphile/compare/1.0.18...1.0.19) (2026-02-12)

### Bug Fixes

* schedule release ([34fc4db](https://github.com/maevsi/postgraphile/commit/34fc4db157a9790d0ec337f6d7fe16b001d4ff17))

## [1.0.18](https://github.com/maevsi/postgraphile/compare/1.0.17...1.0.18) (2026-01-29)

### Bug Fixes

* schedule release ([a675b14](https://github.com/maevsi/postgraphile/commit/a675b145f190fab5dee0b818f76a8e5f6a8a68c2))

## [1.0.17](https://github.com/maevsi/postgraphile/compare/1.0.16...1.0.17) (2026-01-22)

### Bug Fixes

* schedule release ([fb674b5](https://github.com/maevsi/postgraphile/commit/fb674b56edefc4af73a44aacef7386e8e1cfc572))

## [1.0.16](https://github.com/maevsi/postgraphile/compare/1.0.15...1.0.16) (2026-01-15)

### Bug Fixes

* schedule release ([e3fcad9](https://github.com/maevsi/postgraphile/commit/e3fcad97f5c333eb19130037bdd409ecfae61973))

## [1.0.15](https://github.com/maevsi/postgraphile/compare/1.0.14...1.0.15) (2026-01-01)

### Bug Fixes

* schedule release ([001bae9](https://github.com/maevsi/postgraphile/commit/001bae96d499c3634e5814a85af25b3b8e49f71d))

## [1.0.14](https://github.com/maevsi/postgraphile/compare/1.0.13...1.0.14) (2025-12-25)

### Bug Fixes

* schedule release ([1137e8b](https://github.com/maevsi/postgraphile/commit/1137e8bfd94f632c3b12156466495e1ba7b9cbe0))

## [1.0.13](https://github.com/maevsi/postgraphile/compare/1.0.12...1.0.13) (2025-12-11)

### Bug Fixes

* schedule release ([84cff71](https://github.com/maevsi/postgraphile/commit/84cff71c9e650f0fbee3483df750c7ac2579373c))

## [1.0.12](https://github.com/maevsi/postgraphile/compare/1.0.11...1.0.12) (2025-11-27)

### Bug Fixes

* schedule release ([69afe23](https://github.com/maevsi/postgraphile/commit/69afe23bd6f89e42ee8b10ff024c03f27d25ef65))

## [1.0.11](https://github.com/maevsi/postgraphile/compare/1.0.10...1.0.11) (2025-11-13)

### Bug Fixes

* schedule release ([f841e48](https://github.com/maevsi/postgraphile/commit/f841e48fcc26714e66ffd7bd36ee3174ee04796e))

## [1.0.10](https://github.com/maevsi/postgraphile/compare/1.0.9...1.0.10) (2025-10-30)

### Bug Fixes

* schedule release ([8983414](https://github.com/maevsi/postgraphile/commit/8983414e97927c9ffacf492b8ef5bb93c0173b5f))

## [1.0.9](https://github.com/maevsi/postgraphile/compare/1.0.8...1.0.9) (2025-10-23)

### Bug Fixes

* schedule release ([4e09cfe](https://github.com/maevsi/postgraphile/commit/4e09cfedb3ced20ca8dff72fa2b937792f19f216))

## [1.0.8](https://github.com/maevsi/postgraphile/compare/1.0.7...1.0.8) (2025-10-09)

### Bug Fixes

* schedule release ([c20bfc9](https://github.com/maevsi/postgraphile/commit/c20bfc9d1367de4797df53576a5de57f39e592c5))

## [1.0.7](https://github.com/maevsi/postgraphile/compare/1.0.6...1.0.7) (2025-09-25)

### Bug Fixes

* schedule release ([2c11b14](https://github.com/maevsi/postgraphile/commit/2c11b14bb82fbfdb6b06bd5941d7d56d54ba0b74))

## [1.0.6](https://github.com/maevsi/postgraphile/compare/1.0.5...1.0.6) (2025-09-11)

### Bug Fixes

* schedule release ([8bc11e5](https://github.com/maevsi/postgraphile/commit/8bc11e57d248d7422bac1de2dfd01a6e16d196d4))

## [1.0.5](https://github.com/maevsi/postgraphile/compare/1.0.4...1.0.5) (2025-08-28)

### Bug Fixes

* schedule release ([0830b7c](https://github.com/maevsi/postgraphile/commit/0830b7cb2d6d982d812afef05f99f4f6ac7fc346))

## [1.0.4](https://github.com/maevsi/postgraphile/compare/1.0.3...1.0.4) (2025-08-14)

### Bug Fixes

* schedule release ([f8dcd98](https://github.com/maevsi/postgraphile/commit/f8dcd98a5c83c6cd55a4c246a70976dd5950450f))

## [1.0.3](https://github.com/maevsi/postgraphile/compare/1.0.2...1.0.3) (2025-08-06)

### Bug Fixes

* **ci:** build for `linux/arm64` too ([17590e8](https://github.com/maevsi/postgraphile/commit/17590e8b16ea851e8933202b2c797482fb85d4ae))

## [1.0.2](https://github.com/maevsi/postgraphile/compare/1.0.1...1.0.2) (2025-07-31)

### Bug Fixes

* schedule release ([95d6e01](https://github.com/maevsi/postgraphile/commit/95d6e0152e9ff6c426f1596375f85ca51fc08c95))

## [1.0.1](https://github.com/maevsi/postgraphile/compare/1.0.0...1.0.1) (2025-07-21)

### Bug Fixes

* **renovate:** let all updates trigger a patch-level release ([9ff2570](https://github.com/maevsi/postgraphile/commit/9ff25701176997c69641484428f7eed082dfde9a))
