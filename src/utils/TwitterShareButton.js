import PropTypes from 'prop-types'

import objectToGetParams from './objectToGetParams'
import createShareButton from './createShareButton'

function twitterLink(url, { title, via, hashtags = [] }) {
  if (!url) throw new Error('twitter.url is required')
  if (!Array.isArray(hashtags))
    throw new Error('twitter.hashtags is not an array')

  return (
    'https://x.com/intent/tweet' +
    objectToGetParams({
      url,
      text: title,
      via,
      hashtags: hashtags.join(',')
    })
  )
}

const TwitterShareButton = createShareButton(
  'twitter',
  twitterLink,
  (props) => ({
    hashtags: props.hashtags,
    title: props.title,
    via: props.via
  }),
  {
    hashtags: PropTypes.arrayOf(PropTypes.string),
    title: PropTypes.string,
    via: PropTypes.string
  },
  {
    windowWidth: 550,
    windowHeight: 400
  }
)

export default TwitterShareButton
