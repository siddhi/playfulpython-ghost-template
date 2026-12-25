/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.hbs", "./partials/**/*.hbs", "./assets/js/**/*.js"],
  theme: {
    extend: {
      maxWidth: {
        content: "var(--content-max-width)",
        post: "var(--post-content-max-width)",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "var(--color-content)",
            "--tw-prose-headings": "var(--color-content-alt)",
            "--tw-prose-lead": "var(--color-content)",
            "--tw-prose-links": "var(--color-accent)",
            "--tw-prose-bold": "var(--color-content-alt)",
            "--tw-prose-counters": "var(--color-content-alt)",
            "--tw-prose-bullets": "var(--color-content-alt)",
            "--tw-prose-hr": "var(--color-stroke)",
            "--tw-prose-quotes": "var(--color-content-alt)",
            "--tw-prose-quote-borders": "var(--color-stroke)",
            "--tw-prose-captions": "var(--color-content-muted)",
            "--tw-prose-code": "var(--color-content)",
            "--tw-prose-pre-code": "var(--color-content)",
            "--tw-prose-pre-bg": "var(--pre-background-color)",
            "--tw-prose-th-borders": "var(--color-stroke)",
            "--tw-prose-td-borders": "var(--color-stroke)",
            maxWidth: null,
            hr: {
              marginTop: "2em",
              marginBottom: "2em",
            },
            figcaption: false,
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")]
};
