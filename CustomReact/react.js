
function customRender(reactElement,container){
    // const domElement = document.createElement
    // (reactElement.type)
    // domElement.innerHTML = reactElement.children
    // domElement .setAttribute('href',reactElement.props.href) // href is a key znd reactelement is a value 
    // domElement.setAttribute('target',reactElement.props.target)
    // container.appendChild(domElement)  // here is the problem it is used only 1 and 2 value or attribute etc

 const domElement = document.createElement(reactElement.type)

    domElement.innerHTML= reactElement.children
    for(const prop in reactElement.props){
        if(prop ==='children') continue;
        domElement.setAttribute(prop,reactElement.props
        [prop])
    }
    container.appendChild(domElement)
}

const reactElement = {
    type: 'a',    // what type => type is tell the what type  Element  div ,paragraph etc
    props: {  //properties  props is a object  key value pair 
        href :'https://google.com',
        target :'_blank'

    },
    children : 'click me to visit google'
}

const mainConTainer = document.querySelector('#root');
// render => add the element inside the DOM 
customRender(reactElement,mainConTainer);
