import React from 'react'

function Button({name , onPressed}) {
  return (
    <div>
      <button onClick={onPressed}>{name}</button>
    </div>
  )
}

export default Button
