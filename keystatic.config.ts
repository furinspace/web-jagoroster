import { config, fields, collection } from "@keystatic/core";

export default config({
  storage: {
    kind: "github",
    repo: "furinspace/web-jagoroster",
    branch: "main",
  },

  collections: {
    articles: collection({
      label: "Articles",
      slugField: "title",
      path: "src/content/articles/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({
          name: { label: "Title" },
        }),
        description: fields.text({
          label: "Description",
        }),
        date: fields.date({
          label: "Publication Date",
        }),
        content: fields.markdoc({
          label: "Content",
          options: {
            image: {
              directory: "src/assets/images/articles",
              publicPath: "/images/articles/",
            },
          },
        }),
      },
    }),

    reference: collection({
      label: "Reference",
      slugField: "title",
      path: "src/content/reference/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({
          name: { label: "Title" },
        }),
        description: fields.text({
          label: "Description",
        }),
        date: fields.date({
          label: "Publication Date",
        }),
        content: fields.markdoc({
          label: "Content",
          options: {
            image: {
              directory: "src/assets/images/reference",
              publicPath: "/images/reference/",
            },
          },
        }),
      },
    }),

    spreadsheets: collection({
      label: "Sample Spreadsheets",
      slugField: "title",
      path: "src/data/spreadsheets/*",
      format: { data: "json" },
      schema: {
        title: fields.slug({
          name: { label: "Spreadsheet Name" },
        }),
        description: fields.text({
          label: "Description",
        }),
        url: fields.url({
          label: "Link",
        }),
      },
    }),

    whitepapers: collection({
      label: "Whitepapers",
      slugField: "title",
      path: "src/data/whitepapers/*",
      format: { data: "json" },
      schema: {
        title: fields.slug({
          name: { label: "Whitepaper Name" },
        }),
        description: fields.text({
          label: "Description",
        }),
        readLink: fields.url({
          label: "Read Link",
        }),
        btnTitle: fields.text({
          label: "Button Title",
        }),
        btnLink: fields.url({
          label: "Button Link",
        }),
      },
    }),
  },
});

