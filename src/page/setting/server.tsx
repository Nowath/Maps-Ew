import React from 'react'
import Client from './client'
import { Suspense } from 'react'

export default function Server() {
  return (
    <Suspense fallback={<span>Loading...</span>}>
        <Client/>
    </Suspense>
  )
}
