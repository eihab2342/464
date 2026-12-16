# 646 Content Studio

Laravel dashboard for the 646 website (the folder above this one). It edits exactly what the page shows: the company, the hero and the list of projects, in Arabic and English. The website's design is not editable here.

- `/admin`: visual editor. The preview is the real website, built from `../src`, and shows edits before saving. Click a part to select it, double-click a text or image to jump to its field.
- **Save draft** keeps the edits private. **Publish** updates `/api/site`. Earlier copies can be restored as a draft.
- `GET /api/site`: public, the published content in the same shape as `../public/data/site.json`. It returns 404 until the first publish.

## Setup

Requirements: PHP 8.4+, Composer, Node, MySQL with an empty `cms_646` database.

```sh
cd ..  && npm install          # the website's packages, also used by the preview
cd dashboard && composer install
cp .env.example .env           # set DB_* and APP_URL
php artisan key:generate
php artisan migrate --seed     # starts from ../public/data/site.json
php artisan storage:link
node resources/preview/build.mjs
php artisan cms:admin          # asks for an email and a password of 12+ characters
php artisan serve
```

Run `node resources/preview/build.mjs` again whenever the website's code or images change.

## Connecting the live website

Publishing only reaches visitors after these two steps:

1. Host this dashboard on a public HTTPS address and set `APP_URL` to it (uploaded images use it).
2. In the website's Vercel project set `VITE_SITE_API=https://<dashboard>/api/site` and redeploy.

If the dashboard is down, the website falls back to its own `site.json`.

## Tests

`php artisan test`, or `php artisan test -c phpunit.mysql.xml` for MySQL (uses the `cms_646_test` database).
