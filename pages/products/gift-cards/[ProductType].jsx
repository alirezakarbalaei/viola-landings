import React, {useState} from 'react'
import Products from '../../../comps/Products'
import { giftCards } from './FeaturesConfig'

export default function productType() {
  // console.log('these are products features: ', config.giftCards)
  return (
    <div>
        <Products cpConfig={giftCards} />
    </div>
  )
}
