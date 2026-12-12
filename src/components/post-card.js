import { Link } from 'gatsby'
import { GatsbyImage, getImage } from 'gatsby-plugin-image'
import React from 'react'
import _s from 'underscore.string'
import TwitterShareButton from '../utils/TwitterShareButton'
import FacebookShareButton from '../utils/FacebookShareButton'
import './post-card.scss'
import Truncate from 'react-truncate'

const PostCard = ({ node, siteUrl }) => {
  const title = node.frontmatter.title || node.fields.slug
  const category =
    node.frontmatter.category &&
    _s(node.frontmatter.category).clean().titleize().value().replace(/_/g, ' ')
  const categorySlug =
    node.fields?.category ||
    (node.frontmatter.category && node.frontmatter.category.toLowerCase())
  const linkUrl = `${siteUrl}${node.fields.slug}`
  return (
    <div
      className="post bg-transparent border-0 shadow-none p-3"
      key={node.fields.slug}
    >
      <div className="container-fluid">
        <div className="row">
          <div className="col-8 text-start">
            <div className="d-flex flex-column justify-content-between h-100">
              <div className="post-meta text-muted text-capitalize d-none d-sm-flex align-items-center mb-2 me-2">
                {categorySlug && (
                  <>
                    <Link to={`/categories/${categorySlug}`} className="p-0">
                      <span className="text-muted">{category}</span>
                    </Link>
                    <span className="mx-2">·</span>
                  </>
                )}
                <span>{node.frontmatter.date}</span>
              </div>
              <Link to={node.fields.slug}>
                <h2 className="m-0 fw-bold">{title}</h2>
                <div className="text-black-50 mt-2 d-none d-sm-block">
                  <Truncate lines={2} ellipsis={<span>...</span>}>
                    {node.frontmatter.description || node.excerpt}
                  </Truncate>
                </div>
              </Link>

              <div className="social d-flex justify-content-between p-0 m-0 bg-transparent">
                <div className="share">
                  <span>share</span>
                  <TwitterShareButton
                    url={linkUrl}
                    title={title}
                    className="d-inline"
                    additionalProps={{ 'aria-label': 'Share on X' }}
                  >
                    <i className="fa-brands fa-x-twitter" />
                  </TwitterShareButton>
                  <FacebookShareButton
                    url={linkUrl}
                    className="d-inline"
                    additionalProps={{ 'aria-label': 'Share on Facebook' }}
                  >
                    <i className="fa-brands fa-facebook-f" />
                  </FacebookShareButton>
                </div>
                {/* <div className="comments d-none d-sm-block">
                  <FacebookProvider appId="1496134842183792">
                    <span className="d-flex flex-row">
                      <CommentsCount
                        href={`${siteUrl}/${node.frontmatter.id}`}
                      />
                      &nbsp;comments
                    </span>
                  </FacebookProvider>
                </div> */}
              </div>
            </div>
          </div>
          <div className="col-4 p-0 px-sm-2">
            <Link to={node.fields.slug}>
              <GatsbyImage
                className="img-fluid rounded"
                image={getImage(node.frontmatter.featuredImage)}
                alt={title}
                objectPosition="center center"
                style={{
                  width: '100%'
                }}
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostCard
