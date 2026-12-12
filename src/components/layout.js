import React from 'react'
import Disclaimer from './disclaimer'
import ScrollToTop from 'react-scroll-up'
import './layout.scss'

class Layout extends React.Component {
  render() {
    const { children } = this.props
    return (
      <>
        <div className="position-absolute" style={{ zIndex: 9999 }}>
          <div className="position-relative">
            <ScrollToTop showUnder={100} duration={800}>
              <span
                className="scrolltop"
                role="button"
                tabIndex={0}
                aria-label="Scroll to top"
              >
                <i className="fa-solid fa-chevron-up mt-2" aria-hidden="true" />
              </span>
            </ScrollToTop>
          </div>
        </div>

        <Disclaimer />
        {children}
        <footer>
          <p>
            This website was built{' '}
            <span className="d-inline-block">
              {' '}
              with <span className="text-red">♥️</span> by{' '}
              <a
                className="d-inline-block"
                href="https://www.oronnadiv.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                {' '}
                Oron Nadiv{' '}
              </a>
            </span>
          </p>
        </footer>
      </>
    )
  }
}

export default Layout
