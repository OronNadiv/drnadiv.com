import { GatsbyImage, getImage } from 'gatsby-plugin-image'
import { Link } from 'gatsby'
import React, { useMemo } from 'react'
import _s from 'underscore.string'
import './posts-sidebar.scss'

const PostsSidebar = ({ posts, profileImage }) => {
  const categories = useMemo(() => {
    const categoriesCollection = {}
    posts.forEach(({ node }) => {
      const category = node.frontmatter.category
      if (category) {
        const categoryLink = node.fields?.category || category.toLowerCase()
        const categoryText = _s(category)
          .clean()
          .titleize()
          .value()
          .replace(/_/g, ' ')
        if (!categoriesCollection[categoryLink]) {
          categoriesCollection[categoryLink] = {
            count: 0,
            link: categoryLink,
            text: categoryText
          }
        }
        categoriesCollection[categoryLink].count += 1
      }
    })
    return categoriesCollection
  }, [posts])

  return (
    <div className="cell author mx-auto pt-3 pb-5">
      <div className="d-flex justify-content-center">
        <GatsbyImage
          className="image"
          image={getImage(profileImage)}
          alt="Profile"
        />
      </div>
      <h2 className="pt-3">About Me</h2>
      <p>
        I am a{' '}
        <a
          href="https://mydoctor.kaiserpermanente.org/ncal/providers/elizabethnadiv"
          target="_blank"
          rel="noopener noreferrer"
        >
          pediatrician at Permanente Medicine (aka Kaiser)
        </a>{' '}
        in Daly City. Originally from San Diego, I completed my undergraduate at
        Duke University and medical school at UCSD. I moved to the Bay Area in
        2005, and joined Kaiser full time in 2014. I live in San Carlos with my
        husband and two daughters. In my free time, I enjoy exercise of any
        kind, eating and cooking plant-based foods, being with my family,
        spending time in nature, reading and participating in book clubs,
        photography, and traveling.{' '}
        <Link to="/intro/">Read more in my introduction.</Link>
      </p>

      <div className="mt-3 blog_sidebar rounded text-center">
        <div className="widget mt-5">
          <div className="sidebar_widget_title fw-bold text-uppercase">
            Categories
          </div>
          <ul className="list-unstyled widget_list my-3 ms-0">
            {Object.keys(categories)
              .sort(_s.naturalCmp)
              .map((key) => {
                const { link, text, count } = categories[key]
                return (
                  <li key={key}>
                    <Link
                      to={`/categories/${link}/`}
                      className="text-capitalize"
                    >
                      {text} ({count})
                    </Link>
                  </li>
                )
              })}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default PostsSidebar
