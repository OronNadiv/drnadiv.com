import React from 'react'
import { Link } from 'gatsby'
import './post-tags.scss'

const PostTags = ({ tags = [] }) => {
  if (!tags || tags.length === 0) {
    return null
  }

  return (
    <div className="tags d-flex flex-row justify-content-start flex-wrap py-5">
      {tags.map((tag) => {
        const label = typeof tag === 'string' ? tag : tag.label
        const tagSlug =
          typeof tag === 'string' ? tag.toLowerCase() : tag.slug
        return (
          <Link
            className="text-uppercase mb-3 me-2 py-2 px-3"
            key={tagSlug}
            to={`/tags/${tagSlug}`}
          >
            {label.replace(/_/g, ' ')}
          </Link>
        )
      })}
    </div>
  )
}

export default PostTags
