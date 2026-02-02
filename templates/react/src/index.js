import React from 'react'
import { createRoot } from 'react-dom/client'
import profile from '../profile.json'

function App(){
  return (
    React.createElement('div',{style:{fontFamily:'Arial',padding:20}},
      React.createElement('h1',null,profile.name),
      React.createElement('p',null,profile.role),
      React.createElement('section',null,
        React.createElement('h2',null,'About'),
        React.createElement('p',null,profile.about)
      )
    )
  )
}

const root = createRoot(document.getElementById('root'))
root.render(React.createElement(App))
