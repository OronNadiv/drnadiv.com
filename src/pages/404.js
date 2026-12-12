import React from 'react'
import { graphql, Link } from 'gatsby'
import Seo from '../components/seo'
import { GatsbyImage, getImage } from 'gatsby-plugin-image'

const color = 'rgb(48, 41, 105)'

const NotFound = ({ data }) => {
  return (
    <>
      <GatsbyImage
        image={getImage(data.sadChildImage)}
        alt="Sad Child"
        style={{
          position: 'absolute',
          zIndex: -100,
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          height: '100%',
          width: '100%',
          objectFit: 'cover'
        }}
      />
      <div
        style={{
          position: 'absolute',
          zIndex: 100,
          top: 'clamp(1.5rem, 6vw, 5rem)',
          left: 'clamp(1rem, 5vw, 5rem)',
          maxWidth: 'min(22rem, calc(100vw - 2rem))',
          background: 'rgba(255, 255, 255, 0.85)',
          padding: '1.5rem',
          borderRadius: '0.75rem'
        }}
      >
        <div className="container">
          <div className="row">
            <h1 style={{ color }}>Page not found</h1>
          </div>
          <div className="row" style={{ color }}>
            The page you are looking for has been removed or relocated.
          </div>
          <div className="row my-3" style={{ color }}>
            The sadness :-(
          </div>
          <div className="row">
            <Link to={'/'}>Back to Articles</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export const pageQuery = graphql`
  query {
    sadChildImage: file(
      sourceInstanceName: { eq: "images" }
      name: { eq: "sad-child-1380992577sV3" }
    ) {
      childImageSharp {
        gatsbyImageData(layout: FULL_WIDTH)
      }
    }
  }
`

export const Head = () => <Seo title="Not Found" />

export default NotFound
