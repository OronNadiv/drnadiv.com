import React from 'react'
import * as Sentry from '@sentry/browser'
import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'
import ErrorBoundary from './src/utils/ErrorBoundary'

import './node_modules/bootstrap/dist/css/bootstrap.min.css'

import './src/styles/shared.scss'

const firebaseConfig = {
  apiKey: 'AIzaSyC7vIjGwuSOdr0yDoMIKrgerPlWaL-yFLI',
  authDomain: 'dr-nadiv.firebaseapp.com',
  databaseURL: 'https://dr-nadiv.firebaseio.com',
  projectId: 'dr-nadiv',
  storageBucket: 'dr-nadiv.appspot.com',
  messagingSenderId: '268607776968',
  appId: '1:268607776968:web:3639471a5a4fd8f22fddfd',
  measurementId: 'G-P1KNZQTJ42'
}

export const onClientEntry = () => {
  Sentry.init({
    dsn: 'https://e6292b9337954a0e8f07672e0d3accd7@sentry.io/1804852',
    environment: process.env.NODE_ENV,
    enabled: ['production', 'stage'].includes(process.env.NODE_ENV)
  })

  try {
    const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
    isSupported()
      .then((supported) => {
        if (supported) {
          getAnalytics(app)
        }
      })
      .catch((e) => {
        console.error('Firebase analytics error', e)
      })
  } catch (e) {
    console.error('Firebase initialization error', e)
  }
}

export const wrapRootElement = ({ element }) =>
  React.createElement(ErrorBoundary, null, element)

export const shouldUpdateScroll = ({
  routerProps: { location },
  getSavedScrollPosition
}) => {
  if (typeof window === 'undefined' || location.hash) {
    return true
  }

  const savedPosition = getSavedScrollPosition(location)
  const targetY = Array.isArray(savedPosition) ? savedPosition[1] || 0 : 0

  const applyScroll = () => {
    window.scrollTo({ top: targetY, left: 0, behavior: 'instant' })
  }

  applyScroll()
  window.requestAnimationFrame(applyScroll)

  return false
}
