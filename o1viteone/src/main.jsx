import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp() {
    return (
        <div>
            <h1>custom App | chai</h1>
        </div>
    )
}

// Correct React element as an object (not used here, but for demonstration)
// const ReactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank',
//         children: 'click me to visit google'
//     }
// };


const anotheruser ="Ankit Rawt"
// React element it is injects itself andthe balance injects , it injects this babale transepilot  
const reactElemnent =React.createElement(
    // paramete tag 'a'
     'a',
     {href:'https://google.com', target:'_blank'},
     'click me to visit Google',
     anotheruser
)

// we can not here if else condition write because it is an evaluated expression isn't it 




// Correct JSX element
const anotherEle = (
    <a href='https://google.com' target='_blank'>visit google</a>
);

// Create root and render (only once)
const root = createRoot(document.getElementById('root'));
// root.render(reactElemnent);
root.render(reactElemnent
)

// Or, to render your custom component:
// root.render(<MyApp />);
// or
// root.render(<App />);

