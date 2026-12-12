const path = require('path')

module.exports = {
  siteMetadata: {
    title: 'The Well Child | Elizabeth Nadiv MD',
    author: 'Oron Nadiv',
    description:
      'Elizabeth Nadiv, MD is an experienced pediatrician who works at Kaiser in Daly City. This blog focuses on nutrition, sleep, parenting, and overall wellness.',
    siteUrl: 'https://www.drnadiv.com/',
    social: {
      twitter: ''
    }
  },
  plugins: [
    'gatsby-plugin-sass',
    'gatsby-plugin-image',
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        path: path.join(__dirname, '/content/blog'),
        name: 'blog'
      }
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        path: path.join(__dirname, '/content/assets'),
        name: 'assets'
      }
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        path: path.join(__dirname, '/src/images'),
        name: 'images'
      }
    },
    {
      resolve: 'gatsby-transformer-remark',
      options: {
        plugins: [
          {
            resolve: 'gatsby-remark-images',
            options: {
              maxWidth: 590
            }
          },
          {
            resolve: 'gatsby-remark-embed-video',
            options: {
              width: 800,
              ratio: 1.77,
              height: 400,
              related: false,
              noIframeBorder: true,
              urlOverrides: [
                {
                  id: 'youtube',
                  embedURL: (videoId) =>
                    `https://www.youtube-nocookie.com/embed/${videoId}`
                }
              ]
            }
          },
          {
            resolve: 'gatsby-remark-responsive-iframe',
            options: {
              wrapperStyle: 'margin-bottom: 1.0725rem'
            }
          },
          'gatsby-remark-prismjs',
          'gatsby-remark-copy-linked-files',
          'gatsby-remark-smartypants'
        ]
      }
    },
    'gatsby-transformer-sharp',
    'gatsby-plugin-sharp',
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'The Well Child',
        short_name: 'The Well Child',
        start_url: '/',
        background_color: '#ffffff',
        theme_color: '#39CDE0',
        display: 'minimal-ui',
        icon: 'content/assets/doctor-2411135_1280.png'
      }
    },
    'gatsby-plugin-sitemap',
    {
      resolve: 'gatsby-plugin-sentry',
      options: {
        dsn: 'https://e6292b9337954a0e8f07672e0d3accd7@sentry.io/1804852',
        environment: process.env.NODE_ENV,
        enabled: (() =>
          ['production', 'stage'].indexOf(process.env.NODE_ENV) !== -1)()
      }
    },
    {
      resolve: 'gatsby-plugin-categories',
      options: {
        templatePath: path.join(__dirname, '/src/templates/category.js'),
        prefix: '/categories/',
        query: `{
          allMarkdownRemark(filter: { frontmatter: { isVisible: { ne: "no" } } }) {
            edges {
              node {
                fields {
                  category
                }
              }
            }
          }
        }`
      }
    },
    {
      resolve: 'gatsby-plugin-tags',
      options: {
        templatePath: path.join(__dirname, '/src/templates/tag.js'),
        query: `{
          allMarkdownRemark(filter: { frontmatter: { isVisible: { ne: "no" } } }) {
            edges {
              node {
                fields {
                  tags
                }
              }
            }
          }
        }`
      }
    },

    {
      resolve: 'gatsby-plugin-typography',
      options: {
        pathToConfigModule: 'src/utils/typography'
      }
    }
  ]
}
