import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import cx from 'classnames'

const isPromise = (obj) =>
  !!obj &&
  (typeof obj === 'object' || typeof obj === 'function') &&
  typeof obj.then === 'function'

const getBoxPositionOnWindowCenter = (width, height) => ({
  left:
    window.outerWidth / 2 +
    (window.screenX || window.screenLeft || 0) -
    width / 2,
  top:
    window.outerHeight / 2 +
    (window.screenY || window.screenTop || 0) -
    height / 2
})

const getBoxPositionOnScreenCenter = (width, height) => ({
  top: (window.screen.height - height) / 2,
  left: (window.screen.width - width) / 2
})

function windowOpen(
  url,
  { height = 400, width = 550, ...configRest },
  onClose
) {
  const config = {
    height,
    width,
    location: 'no',
    toolbar: 'no',
    status: 'no',
    directories: 'no',
    menubar: 'no',
    scrollbars: 'yes',
    resizable: 'no',
    centerscreen: 'yes',
    chrome: 'yes',
    ...(onClose ? {} : { noopener: 'yes', noreferrer: 'yes' }),
    ...configRest
  }

  const shareDialog = window.open(
    url,
    '',
    Object.keys(config)
      .map((key) => `${key}=${config[key]}`)
      .join(', ')
  )

  let interval = null
  if (onClose) {
    interval = window.setInterval(() => {
      try {
        if (shareDialog === null || shareDialog.closed) {
          window.clearInterval(interval)
          onClose(shareDialog)
        }
      } catch (e) {
        console.error(e)
      }
    }, 1000)
  }

  return { shareDialog, interval }
}

class ShareButton extends PureComponent {
  static propTypes = {
    additionalProps: PropTypes.object,
    children: PropTypes.node,
    className: PropTypes.string,
    disabled: PropTypes.bool,
    disabledStyle: PropTypes.object,
    network: PropTypes.string.isRequired,
    networkLink: PropTypes.func.isRequired,
    onClick: PropTypes.func,
    opts: PropTypes.object,
    openWindow: PropTypes.bool,
    url: PropTypes.string.isRequired,
    role: PropTypes.string,
    style: PropTypes.object,
    windowWidth: PropTypes.number,
    windowHeight: PropTypes.number,
    windowPosition: PropTypes.oneOf(['windowCenter', 'screenCenter']),
    beforeOnClick: PropTypes.func,
    onShareWindowClose: PropTypes.func,
    tabIndex: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
  }

  static defaultProps = {
    disabledStyle: {
      opacity: 0.6
    },
    openWindow: true,
    windowPosition: 'windowCenter'
  }

  componentWillUnmount() {
    if (this.closeCheckInterval) {
      window.clearInterval(this.closeCheckInterval)
      this.closeCheckInterval = null
    }
  }

  onClick = (e) => {
    const { disabled, onClick, openWindow, beforeOnClick } = this.props

    if (disabled) {
      return
    }

    e.preventDefault()

    const link = this.link()

    const clickHandler = openWindow
      ? () => this.openWindow(link)
      : () => onClick(link)

    if (beforeOnClick) {
      const returnVal = beforeOnClick()

      if (isPromise(returnVal)) {
        returnVal.then(clickHandler)
      } else {
        clickHandler()
      }
    } else {
      clickHandler()
    }
  }

  openWindow = (link) => {
    const { windowPosition, onShareWindowClose, windowWidth, windowHeight } =
      this.props

    const windowConfig = {
      height: windowHeight,
      width: windowWidth,
      ...(windowPosition === 'windowCenter'
        ? getBoxPositionOnWindowCenter(windowWidth, windowHeight)
        : getBoxPositionOnScreenCenter(windowWidth, windowHeight))
    }

    if (this.closeCheckInterval) {
      window.clearInterval(this.closeCheckInterval)
    }
    const { interval } = windowOpen(link, windowConfig, onShareWindowClose)
    this.closeCheckInterval = interval
  }

  link() {
    const { url, opts, networkLink } = this.props
    return networkLink(url, opts)
  }

  render() {
    const {
      additionalProps,
      children,
      className,
      disabled,
      disabledStyle,
      network,
      style
    } = this.props

    const classes = cx(
      'SocialMediaShareButton',
      `SocialMediaShareButton--${network}`,
      {
        'SocialMediaShareButton--disabled': !!disabled,
        disabled: !!disabled
      },
      className
    )

    const { 'aria-label': ariaLabel, ...restAdditionalProps } =
      additionalProps || {}

    return (
      <button
        type="button"
        aria-label={ariaLabel || `Share on ${network}`}
        {...restAdditionalProps}
        disabled={disabled}
        onClick={this.onClick}
        className={classes}
        style={{
          background: 'none',
          border: 0,
          padding: 0,
          color: 'inherit',
          cursor: 'pointer',
          ...style,
          ...(disabled ? disabledStyle : {})
        }}
      >
        {children}
      </button>
    )
  }
}

function createShareButton(
  network,
  link,
  optsMap = () => ({}),
  propTypes,
  defaultProps = {}
) {
  const CreatedButton = React.forwardRef((props, ref) => {
    const mergedProps = { ...defaultProps, ...props }
    return (
      <ShareButton
        {...mergedProps}
        ref={ref}
        network={network}
        networkLink={link}
        opts={optsMap(mergedProps)}
      />
    )
  })

  CreatedButton.displayName = `createShareButton(${network})`
  CreatedButton.propTypes = propTypes

  return CreatedButton
}

export default createShareButton
