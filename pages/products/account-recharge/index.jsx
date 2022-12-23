import React from 'react'

export const getStaticProps = async () => {

  const res = await fetch(process.env.REACT_APP_RECHARGE_CATEGORY)
  const data = await res.json();
  const rechargeCat = data.data.items;
  return {
    props: {
      rechargeCat 
    }
  }

}

export default function AccountRecharge({rechargeCat}) {
  return (
    <div>
      {
        rechargeCat.map((category,i) => (
          <h1 key={i} >{category.title}</h1>
        ))
      }
    </div>
  )
}
