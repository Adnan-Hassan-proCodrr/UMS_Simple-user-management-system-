import React from 'react'

const Button = ({btnText,btn_id,onClick,className}) => {
  return (
    <button id={btn_id} onClick={onClick} className={className}>
      {btnText}
    </button>
  )
}

export default Button
