import React from 'react'
import { graphql, Link } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import _s from 'underscore.string'
import Section3 from '../components/section-3'

const mainImage = '/images/main.png'

const formatCategoryName = (category) =>
  _s(category || '')
    .clean()
    .titleize()
    .value()
    .replace(/_/g, ' ')

const CategoryTemplate = ({ location, pageContext, data }) => {
  const category = formatCategoryName(pageContext.category)
  const posts = data.allMarkdownRemark.edges

  const title = `Category "${category}"`
  return (
    <Layout location={location} title={title}>
      <div className="main">
        <Section3
          posts={posts}
          allCategoriesAndTags={data.allCategoriesAndTags}
          siteUrl={data.site.siteMetadata.siteUrl}
          profileImage={data.profileImage}
        >
          <div className="mx-2 mx-md-5">
            <div className="rounded bg-white mb-5 py-4 px-3 px-md-5 col d-flex justify-content-between align-items-center flex-wrap gap-2">
              <div className="brand">
                <h5 className="d-inline text-black-50">Category: </h5>
                <h2 className="d-inline text-capitalize">
                  <Link to={location.pathname}>{category}</Link>
                </h2>
              </div>
              <Link to={'/'}>Back to Articles</Link>
            </div>
          </div>
        </Section3>
      </div>
    </Layout>
  )
}

export const pageQuery = graphql`
  query CategoryPage($category: String) {
    site {
      siteMetadata {
        title
        siteUrl
      }
    }
    profileImage: file(
      sourceInstanceName: { eq: "images" }
      name: { eq: "profile" }
    ) {
      childImageSharp {
        gatsbyImageData(width: 250, layout: CONSTRAINED)
      }
    }
    allCategoriesAndTags: allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      limit: 1000
      filter: { frontmatter: { isVisible: { ne: "no" } } }
    ) {
      edges {
        node {
          fields {
            category
            tags
          }
          frontmatter {
            category
            tags
          }
        }
      }
    }
    allMarkdownRemark: allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      limit: 1000
      filter: {
        fields: { category: { eq: $category } }
        frontmatter: { isVisible: { ne: "no" } }
      }
    ) {
      totalCount
      edges {
        node {
          fields {
            slug
            category
          }
          excerpt
          timeToRead
          frontmatter {
            id
            title
            date(formatString: "MMMM DD, YYYY")
            category
            tags
            featuredImage {
              childImageSharp {
                gatsbyImageData(width: 230, layout: CONSTRAINED)
              }
            }
          }
        }
      }
    }
  }
`

export const Head = ({ data, pageContext }) => {
  const categoryPretty = formatCategoryName(pageContext.category)
  const siteUrl = data.site.siteMetadata.siteUrl
  const title = `Category "${categoryPretty}"`
  return <Seo title={title} image={`${siteUrl}${mainImage}`} />
}

export default CategoryTemplate
