# starter-nuxt

A Nuxt app on Pluggie, in TypeScript (Vue 3). This is the `nuxt` kit: the SDK installed and wired,
email and password sign-in working, a basic `pluggie.yaml` and the folder structure, nothing else.
The signed-in page lists, adds and live-updates a `todos` collection to show the wiring; delete
`app/components/TodoList.vue` and start your app.

## Five minutes

1. Create the app: `git clone https://github.com/pluggie-app/starter-nuxt my-app` (or
   `pluggie init my-app --kit nuxt`), then `cd my-app && npm install`.
2. Create the collections: `pluggie config apply -f pluggie.yaml`. It makes `todos`, readable and
   writable by the signed-in owner only.
3. Mint a publishable key for the environment: `pluggie tokens create --scope delivery`. It starts
   with `plg_pk_` and is safe in a page.
4. `cp .env.example .env` and fill in `NUXT_PUBLIC_PLUGGIE_ENVIRONMENT` and
   `NUXT_PUBLIC_PLUGGIE_PUBLISHABLE_KEY`.
5. `npm run dev`, open the page, sign up and add a todo.

`npm run build` builds the app; `npm test` runs the tests.

The client is made in the browser only (a client-only plugin), because the session lives in
`localStorage`. The server render shows "Loading…" until the session is known, then the route
middleware and `app.vue` send a visitor to `/sign-in` and a signed-in user home.

## Where to go next

- `client.push.register({ token, platform })`: register a device for push notifications.
- `client.collection(name).upload(file, { field, entryId })`: store a file and attach it to an entry.
- `client.services.*`: the service operations an end user may call (chat, subscriptions, analytics, ai).
- The [demo apps](https://github.com/pluggie-app/demos), built on this kit, show whole products.

## Folder structure

```
.env.example                the three NUXT_PUBLIC_PLUGGIE_* variables; copy to .env
pluggie.yaml                the collections, applied with `pluggie config apply`
nuxt.config.ts              the public runtime config the variables fill
vitest.config.ts
app/
  app.vue                   follows the auth state and redirects
  plugins/
    pluggie.client.ts       the one place the client is created, in the browser only
  composables/
    useAuth.ts              the auth state (follows auth.onChange) and the client for handlers
  middleware/
    auth.global.ts          the route guard
  utils/
    auth-guard.ts           guard rules, the auth watcher and the sign-in step logic
    config.ts               parses the public runtime config with zod
    pluggie.ts              createAppClient
    error-message.ts        the text shown for a thrown error
  pages/
    sign-in.vue             sign in, sign up with the confirm code, and the MFA step when asked for
    index.vue               the signed-in home
  components/
    TodoList.vue            the example: list, create and subscribe
tests/                      Vitest with a mocked fetch
```

## API reference

On your Pluggie site (`https://pluggie.app`, or your own origin): [`/docs/api`](https://pluggie.app/docs/api) and `/docs/api/<service id>`; OpenAPI at `/api-reference/openapi/all.json`; Postman at `/api-reference/postman/all.postman_collection.json` with `/api-reference/postman/pluggie.postman_environment.json` (set `baseUrl` and `token` to your own).

## License

MIT
