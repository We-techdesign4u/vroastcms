/** @type {import('tailwindcss').Config} */
const config = {
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: [
            {
              '--tw-prose-body': 'var(--text)',
              '--tw-prose-headings': 'var(--text)',
              h1: {
                fontWeight: 'normal',
                marginBottom: '0.25em',
              },
              h2: {
                fontWeight: 'normal',
                marginBottom: '0.25em',
                fontSize: '2.25rem',
              },
            },
          ],
        },
        base: {
          css: [
            {
              h1: {
                fontSize: '4.375rem',
              },
              h2: {
                fontSize: '2.25rem',
              },
              h3: {
                fontSize: '1.5625rem',
              },
            },
          ],
        },
        md: {
          css: [
            {
              h1: {
                fontSize: '12.5rem',
              },
              h2: {
                fontSize: '6.25rem',
              },
              h3: {
                fontSize: '3.125rem',
              },
            },
          ],
        },
      },
    },
  },
}

export default config
