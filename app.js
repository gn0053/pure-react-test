const Person = props => {
    return React.createElement('div', {}, [
        React.createElement('h1', {}, props.name),
        React.createElement('p', {}, props.occupation),

    ]);
}

const App = () => {
    return React.createElement("div", {}, [ //element, props, child
        React.createElement("h1", {class:'title'}, 'React IS rendered'),
        React.createElement(Person, {name:'Juan Carlos', occupation:'Developer'}, null),
        React.createElement(Person, {name:'Kristine', occupation:'Team Lead'}, null),
        React.createElement(Person, {name:'Jarome', occupation:'Store Manager'}, null)
    ]);
}

ReactDOM.render(
    React.createElement(App),
    document.getElementById('root')
);