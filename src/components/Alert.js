import React from 'react'

const Alert = (props) => {
  return (
    <div style={{ height: '50px' }}>
      {props.message && <div className="alert alert-success" role="alert">{props.message}</div>}
    </div>
  )
}

export default Alert