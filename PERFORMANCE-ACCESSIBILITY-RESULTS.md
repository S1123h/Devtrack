# Lighthouse and WAVE results

Record actual results after deployment. Do not submit estimated scores.

## How to test

1. Deploy the site or run `npx serve .` locally.
2. Open Chrome DevTools > Lighthouse.
3. Select Performance, Accessibility, Best Practices, and SEO; choose Mobile and clear storage.
4. Run the audit at least three times and record the median result.
5. Run WAVE on the home page, project list, details dialog, and mobile layout.
6. Save screenshots in `docs/screenshots/`.

## Results template

| Run | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1 |  |  |  |  |  |  |  |
| 2 |  |  |  |  |  |  |  |
| 3 |  |  |  |  |  |  |  |

## WAVE findings

| Page / state | Errors | Contrast errors | Alerts | Features | Notes / fixes |
|---|---:|---:|---:|---:|---|
| Home |  |  |  |  |  |
| Projects |  |  |  |  |  |
| Details modal |  |  |  |  |  |
| Mobile |  |  |  |  |  |
