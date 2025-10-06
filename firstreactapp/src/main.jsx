import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp() {
  const username = "ranjanbhai7485"
  return (
    <h1>Rahul Kumar ! {username} </h1>
  );
}


// const reactElement = {
//     type: 'a',
//     props: {
//         href: 'https://www.google.com',
//         target: '_blank',
//     },
//     children: 'Click here to visit google.com'
// }

// const reactElement = (
//   <a href="https://www.google.com">visit google</a>
// );

// const reactElement = React.createElement(
//   'a',
//   { href: 'https://www.google.com', target: '_blank' },
//   'Click here to visit google.com'

// )

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyApp />
    {/* <App /> */}
    {/* {reactElement} */}
    {/* {reactElement} */}

  </StrictMode>,
)
