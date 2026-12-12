import { Hono } from 'hono'

const app = new Hono()

const welcomeStrings = [
  "Hello Hono!",
  "To learn more about Hono on Vercel, visit https://vercel.com/docs/frameworks/hono",
]

app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hono on Vercel</title>
        <style>
          body {
            font-family: system-ui, -apple-system, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 2rem;
            line-height: 1.6;
          }
          h1 {
            color: #0070f3;
          }
        </style>
      </head>
      <body>
        <h1>Hello Hono!</h1>
        <p>To learn more about Hono on Vercel, visit <a href="https://vercel.com/docs/frameworks/hono">https://vercel.com/docs/frameworks/hono</a></p>
        <script type="module">
          import { injectSpeedInsights } from 'https://esm.sh/@vercel/speed-insights';
          injectSpeedInsights();
        </script>
      </body>
    </html>
  `)
})

export default app
